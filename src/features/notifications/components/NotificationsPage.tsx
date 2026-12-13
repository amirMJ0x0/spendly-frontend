import { useState } from "react";
import {
  Alert,
  Button,
  Group,
  Pagination,
  Paper,
  Progress,
  Skeleton,
  Stack,
  Text,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { Bell, CheckCheck } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { extractErrorMessage } from "@/lib/errors";
import { toPersianDigits } from "@/lib/jalali";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "../api/hooks";
import { NotificationItem } from "./NotificationItem";

const PAGE_SIZE = 20;
const faNumber = new Intl.NumberFormat("fa-IR");

export function NotificationsPage() {
  const [page, setPage] = useState(1);

  const { data, isPending, isError, isFetching, error, refetch } =
    useNotifications({ page, page_size: PAGE_SIZE });
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();

  const items = data?.results ?? [];
  const total = data?.count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const unread = items.filter((item) => !item.is_read).length;

  const handleMarkRead = (id: number) => {
    markRead.mutate(id, {
      onError: (err) =>
        notifications.show({
          title: "خطا",
          message: extractErrorMessage(err),
          color: "red",
        }),
    });
  };

  const handleMarkAllRead = () => {
    markAllRead.mutate(undefined, {
      onError: (err) =>
        notifications.show({
          title: "خطا",
          message: extractErrorMessage(err),
          color: "red",
        }),
      onSuccess: (result) =>
        notifications.show({
          title: "انجام شد",
          message: `${toPersianDigits(result.updated)} اعلان خوانده شد.`,
          color: "green",
        }),
    });
  };

  return (
    <div>
      <PageHeader
        title="اعلان‌ها"
        description="هشدارهای بودجه، گزارش‌های ماهانه و یادآوری‌های اسپندلی."
        actions={
          <Button
            leftSection={<CheckCheck size={16} />}
            variant="light"
            disabled={markAllRead.isPending}
            loading={markAllRead.isPending}
            onClick={handleMarkAllRead}
          >
            خواندن همه
          </Button>
        }
      />

      {isPending && (
        <Paper p="md" radius="xl" withBorder className="bg-white">
          <Stack gap="xs">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} height={80} radius="md" />
            ))}
          </Stack>
        </Paper>
      )}

      {isError && (
        <Alert color="red" title="خطا در دریافت اعلان‌ها" radius="lg">
          <Stack gap="sm" align="flex-start">
            <Text size="sm">{extractErrorMessage(error)}</Text>
            <Button size="xs" variant="light" onClick={() => refetch()}>
              تلاش دوباره
            </Button>
          </Stack>
        </Alert>
      )}

      {!isPending && !isError && items.length === 0 && (
        <EmptyState
          icon={Bell}
          title="هنوز اعلانی ندارید"
          description="وقتی بودجه‌ای به مرز هشدار برسد یا گزارش ماهانه آماده شود، اینجا نمایش داده می‌شود."
        />
      )}

      {!isPending && !isError && items.length > 0 && (
        <Paper
          radius="xl"
          withBorder
          className="border-slate-200 bg-white"
        >
          {isFetching && <Progress value={100} animated size={3} />}

          <Stack gap="xs" p="md">
            {items.map((item) => (
              <NotificationItem
                key={item.id}
                notification={item}
                onMarkRead={handleMarkRead}
                markingRead={markRead.isPending && markRead.variables === item.id}
              />
            ))}
          </Stack>

          <Group
            justify="space-between"
            px="md"
            py="sm"
            gap="sm"
            wrap="wrap"
            className="border-t border-slate-100"
          >
            <Text size="xs" c="dimmed">
              {faNumber.format(total)} اعلان
              {unread > 0 && ` · ${faNumber.format(unread)} خوانده‌نشده در این صفحه`}
            </Text>
            {totalPages > 1 && (
              <Pagination
                total={totalPages}
                value={page}
                onChange={setPage}
                size="sm"
                radius="md"
                withEdges={totalPages > 7}
              />
            )}
          </Group>
        </Paper>
      )}
    </div>
  );
}
