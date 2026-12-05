import { Box } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createFileRoute,
  Outlet,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import {
  fetchCurrentUser,
  requireAuthenticatedUser,
} from "../features/auth/api/guards";
import { AppHeader } from "@/components/layout/AppHeader";
import { MobileNavDrawer } from "@/components/layout/MobileNavDrawer";
import type { UnreadCountResponse } from "@/components/layout/types";
import { apiClient } from "../lib/axios";
import { queryKeys } from "../lib/query-keys";

async function fetchUnreadNotificationsCount(): Promise<UnreadCountResponse> {
  const { data } = await apiClient.get<UnreadCountResponse>(
    "/notifications/unread-count/",
  );
  return data;
}

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context, location }) => {
    await requireAuthenticatedUser({
      queryClient: context.queryClient,
      redirectTo: location.href,
    });
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] =
    useDisclosure(false);
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: queryKeys.user.me(),
    queryFn: fetchCurrentUser,
  });

  const { data: unreadData } = useQuery({
    queryKey: queryKeys.notifications.unreadCount(),
    queryFn: fetchUnreadNotificationsCount,
  });

  const handleLogout = async () => {
    try {
      await apiClient.post("/auth/logout/");
    } finally {
      queryClient.clear();
      await navigate({ to: "/auth/login" });
    }
  };

  return (
    <Box dir="rtl" className="min-h-screen bg-[#f6f7fb] text-slate-800">
      <AppHeader
        currentPath={location.pathname}
        drawerOpened={drawerOpened}
        onToggleDrawer={toggleDrawer}
        user={user}
        unreadCount={unreadData?.unread_count ?? 0}
        onLogout={handleLogout}
      />

      <MobileNavDrawer
        opened={drawerOpened}
        onClose={closeDrawer}
        currentPath={location.pathname}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </Box>
  );
}
