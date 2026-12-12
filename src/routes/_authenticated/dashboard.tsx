import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/features/dashboard";
import { validateDashboardSearch } from "@/features/dashboard/utils/search";

export const Route = createFileRoute("/_authenticated/dashboard")({
  validateSearch: validateDashboardSearch,
  component: DashboardPage,
});
