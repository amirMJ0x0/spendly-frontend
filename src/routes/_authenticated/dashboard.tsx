import { createFileRoute, redirect } from "@tanstack/react-router";
import { authApi } from "@/features/auth";

export const Route = createFileRoute("/_authenticated/dashboard")({
  beforeLoad: async () => {
    try {
      const user = await authApi.getMe();
      return { user };
    } catch {
      throw redirect({
        to: "/auth/login",
        search: { redirect: "/dashboard" },
      });
    }
  },
  component: DashboardPage,
});

function DashboardPage() {
  const { user } = Route.useRouteContext();
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Spendly Dashboard</h1>
      <p>Welcome back, {user.email}</p>
    </div>
  );
}
