import type { BudgetStatus } from "./types";

export const STATUS_STYLE: Record<
  BudgetStatus,
  { label: string; badgeColor: string; barColor: string }
> = {
  OK: { label: "مناسب", badgeColor: "teal", barColor: "teal.6" },
  WARNING: { label: "هشدار", badgeColor: "yellow", barColor: "yellow.6" },
  EXCEEDED: { label: "تجاوز از بودجه", badgeColor: "red", barColor: "red.6" },
};
