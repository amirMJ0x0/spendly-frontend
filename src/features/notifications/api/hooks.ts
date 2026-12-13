import { createElement, useCallback, useEffect, useRef } from "react";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { notifications } from "@mantine/notifications";
import { queryKeys, type NotificationsListParams } from "@/lib/query-keys";
import type { PaginatedResponse } from "@/lib/types";
import { notificationApi, notificationsStreamUrl } from "./index";
import type {
  Notification,
  NotificationUnreadCount,
} from "../types";
import { notificationStyle } from "../utils/format";

type NotificationListData = PaginatedResponse<Notification>;

const NOTIFICATIONS_PAGE_SIZE = 20;

/** Reconnect delays: 1s, 2s, 4s … capped at 30s. */
const RETRY_BASE_DELAY = 1000;
const RETRY_MAX_DELAY = 30_000;
/** Time a stream must stay open before its retry budget resets. */
const STREAM_SETTLE_DELAY = 10_000;
const notificationListPrefix = [
  ...queryKeys.notifications.all,
  "list",
] as const;

// ─────────────────────────────────────────────
// Queries
// ─────────────────────────────────────────────

export const useUnreadNotificationsCount = () => {
  return useQuery({
    queryKey: queryKeys.notifications.unreadCount(),
    queryFn: notificationApi.unreadCount,
    staleTime: 1000 * 30,
  });
};

export const useNotifications = (
  params: NotificationsListParams = { page: 1, page_size: NOTIFICATIONS_PAGE_SIZE },
) => {
  return useQuery({
    queryKey: queryKeys.notifications.list(params),
    queryFn: () => notificationApi.list(params),
    staleTime: 1000 * 30,
    placeholderData: keepPreviousData,
  });
};

// ─────────────────────────────────────────────
// Cache helpers
// ─────────────────────────────────────────────

function mapListCaches(
  queryClient: QueryClient,
  updater: (data: NotificationListData) => NotificationListData,
) {
  const entries = queryClient.getQueriesData<NotificationListData>({
    queryKey: notificationListPrefix,
  });

  for (const [key, data] of entries) {
    if (!data) continue;
    const next = updater(data);
    if (next !== data) queryClient.setQueryData(key, next);
  }
}

function setUnreadCount(
  queryClient: QueryClient,
  updater: (count: number) => number,
) {
  queryClient.setQueryData<NotificationUnreadCount>(
    queryKeys.notifications.unreadCount(),
    (previous) =>
      previous
        ? { ...previous, unread_count: Math.max(0, updater(previous.unread_count)) }
        : previous,
  );
}

/**
 * Put a notification from the SSE stream into the cache.
 * Returns `false` when the id is already known (replayed event).
 */
function applyIncomingNotification(
  queryClient: QueryClient,
  incoming: Notification,
): boolean {
  const entries = queryClient.getQueriesData<NotificationListData>({
    queryKey: notificationListPrefix,
  });
  const cached = entries.filter(
    (entry): entry is [readonly unknown[], NotificationListData] =>
      Boolean(entry[1]),
  );

  const alreadySeen = cached.some(([, data]) =>
    data.results.some((item) => item.id === incoming.id),
  );
  if (alreadySeen) return false;

  let prepended = false;
  for (const [key, data] of cached) {
    const params = (key[2] ?? {}) as NotificationsListParams;
    if ((params.page ?? 1) !== 1) continue;

    queryClient.setQueryData<NotificationListData>(key, {
      ...data,
      count: data.count + 1,
      results: [incoming, ...data.results],
    });
    prepended = true;
  }

  if (!incoming.is_read) {
    if (prepended) {
      setUnreadCount(queryClient, (count) => count + 1);
      if (!queryClient.getQueryData(queryKeys.notifications.unreadCount())) {
        queryClient.invalidateQueries({
          queryKey: queryKeys.notifications.unreadCount(),
        });
      }
    } else {
      // No list loaded yet — reconcile from the server instead of guessing.
      queryClient.invalidateQueries({
        queryKey: queryKeys.notifications.all,
      });
    }
  }

  return true;
}

function showLiveNotificationToast(notification: Notification) {
  const style = notificationStyle(notification.type);

  notifications.show({
    id: `live-notification-${notification.id}`,
    title: notification.title,
    message: notification.body,
    color: style.color,
    icon: createElement(style.icon, { size: 18 }),
    autoClose: 7000,
  });
}

// ─────────────────────────────────────────────
// Mutations
// ─────────────────────────────────────────────

export const useMarkNotificationRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => notificationApi.markRead(id),
    onMutate: (id) => {
      const previousLists = queryClient.getQueriesData<NotificationListData>({
        queryKey: notificationListPrefix,
      });
      const previousCount =
        queryClient.getQueryData<NotificationUnreadCount>(
          queryKeys.notifications.unreadCount(),
        );

      let wasUnread = false;
      mapListCaches(queryClient, (data) => {
        let changed = false;
        const results = data.results.map((item) => {
          if (item.id !== id || item.is_read) return item;
          wasUnread = true;
          changed = true;
          return { ...item, is_read: true };
        });
        return changed ? { ...data, results } : data;
      });

      if (wasUnread) setUnreadCount(queryClient, (count) => count - 1);

      return { previousLists, previousCount, wasUnread };
    },
    onError: (_error, _id, context) => {
      context?.previousLists.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
      if (context?.previousCount !== undefined) {
        queryClient.setQueryData(
          queryKeys.notifications.unreadCount(),
          context.previousCount,
        );
      }
    },
    onSuccess: (updated) => {
      mapListCaches(queryClient, (data) => {
        const results = data.results.map((item) =>
          item.id === updated.id ? updated : item,
        );
        return { ...data, results };
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.notifications.unreadCount(),
      });
    },
  });
};

export const useMarkAllNotificationsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => notificationApi.markAllRead(),
    onMutate: () => {
      const previousLists = queryClient.getQueriesData<NotificationListData>({
        queryKey: notificationListPrefix,
      });
      const previousCount =
        queryClient.getQueryData<NotificationUnreadCount>(
          queryKeys.notifications.unreadCount(),
        );

      mapListCaches(queryClient, (data) => ({
        ...data,
        results: data.results.map((item) =>
          item.is_read ? item : { ...item, is_read: true },
        ),
      }));
      setUnreadCount(queryClient, () => 0);

      return { previousLists, previousCount };
    },
    onError: (_error, _variables, context) => {
      context?.previousLists.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
      if (context?.previousCount !== undefined) {
        queryClient.setQueryData(
          queryKeys.notifications.unreadCount(),
          context.previousCount,
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.notifications.all,
      });
    },
  });
};

// ─────────────────────────────────────────────
// Real-time stream
// ─────────────────────────────────────────────

function parseNotificationEvent(data: unknown): Notification | null {
  if (typeof data !== "string") return null;

  try {
    const parsed: unknown = JSON.parse(data);
    if (!parsed || typeof parsed !== "object") return null;

    const candidate = parsed as Partial<Notification>;
    if (
      typeof candidate.id !== "number" ||
      typeof candidate.title !== "string" ||
      typeof candidate.body !== "string" ||
      typeof candidate.is_read !== "boolean" ||
      typeof candidate.created_at !== "string" ||
      typeof candidate.type !== "string"
    ) {
      return null;
    }

    return candidate as Notification;
  } catch {
    return null;
  }
}

/**
 * Opens one `EventSource` while the app is authenticated.
 * The browser sends the `access_token` HttpOnly cookie automatically.
 */
export const useNotificationStream = (enabled = true) => {
  const queryClient = useQueryClient();
  const disconnectRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (!enabled || typeof window === "undefined" || typeof EventSource === "undefined") {
      return;
    }

    let source: EventSource | null = null;
    let disposed = false;
    let retryTimer: number | null = null;
    let settleTimer: number | null = null;
    let attempt = 0;

    const clearRetry = () => {
      if (retryTimer !== null) {
        window.clearTimeout(retryTimer);
        retryTimer = null;
      }
    };

    const clearSettle = () => {
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
    };

    /** Wait a growing delay, then try again. No token work here. */
    const scheduleReconnect = () => {
      if (disposed) return;
      clearRetry();
      const delay = Math.min(RETRY_BASE_DELAY * 2 ** attempt, RETRY_MAX_DELAY);
      attempt += 1;
      retryTimer = window.setTimeout(() => {
        retryTimer = null;
        connect();
      }, delay);
    };

    function connect() {
      if (disposed) return;

      source = new EventSource(notificationsStreamUrl, {
        withCredentials: true,
      });

      source.onopen = () => {
        // Reset the backoff only if the stream stays up.
        clearSettle();
        settleTimer = window.setTimeout(() => {
          settleTimer = null;
          attempt = 0;
        }, STREAM_SETTLE_DELAY);
      };

      source.addEventListener("notification", (event) => {
        const notification = parseNotificationEvent(
          (event as MessageEvent<string>).data,
        );
        if (!notification) return;

        const isNew = applyIncomingNotification(queryClient, notification);
        if (isNew) showLiveNotificationToast(notification);
      });

      source.addEventListener("resync", () => {
        // `Last-Event-ID` replay was unavailable: refetch both resources.
        queryClient.invalidateQueries({
          queryKey: queryKeys.notifications.all,
        });
      });

      source.onerror = () => {
        // CONNECTING means the browser reconnects on its own.
        if (disposed || !source) return;
        if (source.readyState !== EventSource.CLOSED) return;

        source.close();
        source = null;
        clearSettle();

        // A close is not a logout. Retrying after a delay also stops a
        // failing stream from looping fast.
        scheduleReconnect();
      };
    }

    connect();

    const disconnect = () => {
      disposed = true;
      clearRetry();
      clearSettle();
      source?.close();
      source = null;
    };
    disconnectRef.current = disconnect;

    return disconnect;
  }, [enabled, queryClient]);

  const disconnect = useCallback(() => {
    disconnectRef.current();
  }, []);

  return { disconnect };
};
