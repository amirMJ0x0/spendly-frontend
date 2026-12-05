import { Text, Title } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { fetchCurrentUser } from "@/features/auth/api/guards";
import { queryKeys } from "@/lib/query-keys";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  // The layout guard already loaded the user; this reads it from the cache.
  const { data: user } = useQuery({
    queryKey: queryKeys.user.me(),
    queryFn: fetchCurrentUser,
  });

  const displayName =
    user?.full_name || user?.email || (user?.is_guest ? "کاربر مهمان" : "کاربر");

  return (
    <div>
      <Title order={2} fw={800} className="text-slate-900">
        خلاصه Spendly
      </Title>
      <Text c="dimmed" size="sm" mt={4}>
        خوش آمدی، {displayName}
      </Text>
    </div>
  );
}
