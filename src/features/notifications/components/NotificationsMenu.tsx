import {
  ActionIcon,
  Badge,
  Button,
  Group,
  Loader,
  Popover,
  ScrollArea,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { useNavigate } from "@tanstack/react-router";
import { Bell, CheckCheck } from "lucide-react";
import { extractErrorMessage } from "@/lib/errors";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "../api/hooks";
import { NotificationItem } from "./NotificationItem";

interface NotificationsMenuProps {
  unreadCount: number;
}

export function NotificationsMenu({ unreadCount }: NotificationsMenuProps) {
  const navigate = useNavigate();
  const [opened, { open, close, toggle }] = useDisclosure(false);

  const { data, isPending, isError, refetch } = useNotifications();
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();

  const items = data?.results ?? [];

  const handleMarkRead = (id: number) => {
    markRead.mutate(id, {
      onError: (error) =>
        notifications.show({
          title: "خطا",
          message: extractErrorMessage(error),
          color: "red",
        }),
    });
  };

  const handleMarkAllRead = () => {
    markAllRead.mutate(undefined, {
      onError: (error) =>
        notifications.show({
          title: "خطا",
          message: extractErrorMessage(error),
          color: "red",
        }),
    });
  };

  const openAll = () => {
    close();
    void navigate({ to: "/notifications" });
  };

  return (
    <Popover
      opened={opened}
      onChange={(next) => (next ? open() : close())}
      width={380}
      position="bottom-end"
      shadow="md"
      withArrow
      radius="lg"
    >
      <Popover.Target>
        <ActionIcon
          variant="outline"
          color="darkgray"
          size="lg"
          radius="md"
          className="relative overflow-visible!"
          aria-label={
            unreadCount > 0
              ? `اعلان‌ها، ${unreadCount} خوانده‌نشده`
              : "اعلان‌ها"
          }
          onClick={toggle}
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="pointer-events-none absolute -top-1.5 -inset-e-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white shadow-sm">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </ActionIcon>
      </Popover.Target>

      <Popover.Dropdown>
        <Stack gap="sm">
          <Group justify="space-between" wrap="nowrap">
            <Group gap="xs">
              <Text size="sm" fw={700}>
                اعلان‌ها
              </Text>
              <Badge size="xs" variant="light" color="blue">
                {unreadCount} خوانده‌نشده
              </Badge>
            </Group>

            <Button
              size="compact-xs"
              variant="subtle"
              leftSection={<CheckCheck size={14} />}
              disabled={unreadCount === 0 || markAllRead.isPending}
              loading={markAllRead.isPending}
              onClick={handleMarkAllRead}
            >
              خواندن همه
            </Button>
          </Group>

          {isPending && (
            <Group justify="center" py="md">
              <Loader size="sm" />
            </Group>
          )}

          {isError && (
            <Stack gap="xs" align="flex-start" py="xs">
              <Text size="xs" c="red">
                دریافت اعلان‌ها ناموفق بود.
              </Text>
              <Button
                size="compact-xs"
                variant="light"
                onClick={() => refetch()}
              >
                تلاش دوباره
              </Button>
            </Stack>
          )}

          {!isPending && !isError && items.length === 0 && (
            <Text size="xs" c="dimmed" ta="center" py="md">
              هنوز اعلانی ندارید.
            </Text>
          )}

          {items.length > 0 && (
            <ScrollArea.Autosize mah={380} type="auto" offsetScrollbars>
              <Stack gap="xs">
                {items.map((item) => (
                  <NotificationItem
                    key={item.id}
                    notification={item}
                    onMarkRead={handleMarkRead}
                    markingRead={
                      markRead.isPending && markRead.variables === item.id
                    }
                  />
                ))}
              </Stack>
            </ScrollArea.Autosize>
          )}

          <Button size="xs" variant="light" fullWidth onClick={openAll}>
            مشاهده همه اعلان‌ها
          </Button>
        </Stack>
      </Popover.Dropdown>
    </Popover>
  );
}
