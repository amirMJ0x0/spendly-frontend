import { createFileRoute } from "@tanstack/react-router";
import { BudgetsPage } from "@/features/budgets";
import { validateBudgetsSearch } from "@/features/budgets/utils/month";

export const Route = createFileRoute("/_authenticated/budgets")({
  validateSearch: validateBudgetsSearch,
  component: BudgetsPage,
});
