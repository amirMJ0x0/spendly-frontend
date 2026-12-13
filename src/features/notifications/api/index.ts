import { apiClient } from "@/lib/axios";
import type { NotificationsListParams } from "@/lib/query-keys";
import type { PaginatedResponse } from "@/lib/types";
import type {
  MarkAllReadResponse,
  Notification,
  NotificationUnreadCount,
} from "../types";

/**
 * Same-origin API path (`/api/…`). `EventSource` cannot use the axios instance,
 * so it needs a full URL path. It must stay same-origin: the httpOnly auth
 * cookies belong to this origin and are not sent to another host.
 */
const API_BASE_URL = String(apiClient.defaults.baseURL ?? "/api").replace(
  /\/?$/,
  "/",
);

export const notificationsStreamUrl = `${API_BASE_URL}notifications/stream/`;

export const notificationApi = {
  list: async (params: NotificationsListParams = {}) => {
    const { data } = await apiClient.get<PaginatedResponse<Notification>>(
      "notifications/",
      { params },
    );
    return data;
  },

  unreadCount: async () => {
    const { data } = await apiClient.get<NotificationUnreadCount>(
      "notifications/unread-count/",
    );
    return data;
  },

  markRead: async (id: number) => {
    const { data } = await apiClient.post<Notification>(
      `notifications/${id}/mark-read/`,
    );
    return data;
  },

  markAllRead: async () => {
    const { data } = await apiClient.post<MarkAllReadResponse>(
      "notifications/mark-all-read/",
    );
    return data;
  },
};
