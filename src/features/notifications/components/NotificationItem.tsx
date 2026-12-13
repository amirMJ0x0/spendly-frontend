import { ActionIcon, Group, Stack, Text, ThemeIcon, Tooltip } from "@mantine/core";
import { Check } from "lucide-react";
import type { Notification } from "../types";
import {
  formatNotificationDateTime,
  formatNotificationRelativeTime,
  notificationStyle,
} from "../utils/format";

interface NotificationItemProps {
  notification: Notification;
  onMarkRead?: (id: number) => void;
  markingRead?: boolean;
}

export function NotificationItem({
  notification,
  onMarkRead,
  markingRead = false,
}: NotificationItemProps) {
  const style = notificationStyle(notification.type);
  const Icon = style.icon;

  return (
    <Group
      align="flex-start"
      gap="sm"
      wrap="nowrap"
      className={`rounded-xl border p-3 ${
        notification.is_read
          ? "border-slate-200 bg-white"
          : style.accentClass
      }`}
    >
      <ThemeIcon
        size={34}
        radius="xl"
        variant="light"
        color={style.color}
        className="shrink-0"
      >
        <Icon size={17} />
      </ThemeIcon>

      <Stack gap={3} className="min-w-0 flex-1">
        <Group gap="xs" justify="space-between" wrap="nowrap" align="flex-start">
          <Group gap={6} wrap="nowrap" className="min-w-0">
            {!notification.is_read && (
              <span
                className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-blue-500"
                aria-label="خوانده‌نشده"
              />
            )}
            <Text
              size="sm"
              fw={700}
              lineClamp={1}
              className="text-slate-900"
            >
              {notification.title}
            </Text>
          </Group>

          <Tooltip label={formatNotificationDateTime(notification.created_at)}>
            <Text
              size="11px"
              c="dimmed"
              className="shrink-0 whitespace-nowrap"
            >
              {formatNotificationRelativeTime(notification.created_at)}
            </Text>
          </Tooltip>
        </Group>

        <Text size="xs" c="dimmed" className="leading-5">
          {notification.body}
        </Text>

        <Text size="10px" fw={600} c={style.color} mt={2}>
          {style.label}
        </Text>
      </Stack>

      {!notification.is_read && onMarkRead && (
        <Tooltip label="خوانده شد">
          <ActionIcon
            variant="subtle"
            color="gray"
            size="sm"
            aria-label={`علامت‌گذاری «${notification.title}» به عنوان خوانده‌شده`}
            loading={markingRead}
            onClick={() => onMarkRead(notification.id)}
          >
            <Check size={15} />
          </ActionIcon>
        </Tooltip>
      )}
    </Group>
  );
}
