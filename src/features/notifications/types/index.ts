export type NotificationType =
  | "BUDGET_WARNING"
  | "BUDGET_EXCEEDED"
  | "MONTHLY_REPORT"
  | "REMINDER";

export interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  body: string;
  is_read: boolean;
  meta: Record<string, unknown> | null;
  created_at: string;
}

export interface NotificationUnreadCount {
  unread_count: number;
}

export interface MarkAllReadResponse {
  updated: number;
}

/** Payload of the SSE `resync` event. */
export interface NotificationResyncEvent {
  reason: string;
}
