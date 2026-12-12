import { Link } from "@tanstack/react-router";
import { Badge, Progress, Skeleton, Text } from "@mantine/core";
import { ArrowLeft, PiggyBank } from "lucide-react";
import {
  ReportCard,
  type BudgetProgressReport,
  type BudgetStatus,
} from "@/features/reports";
import { formatCurrency } from "@/lib/format";
import { formatJalaliMonthLabel, toJalaliDate } from "@/lib/jalali";
import { formatPercentValue } from "../utils/search";

interface BudgetProgressCardProps {
  budgets?: BudgetProgressReport;
  pending: boolean;
}

const STATUS_STYLE: Record<
  BudgetStatus,
  { label: string; badgeColor: string; barColor: string }
> = {
  OK: { label: "مناسب", badgeColor: "teal", barColor: "teal.6" },
  WARNING: { label: "هشدار", badgeColor: "yellow", barColor: "yellow.6" },
  EXCEEDED: { label: "تجاوز از بودجه", badgeColor: "red", barColor: "red.6" },
};

function formatBudgetMonth(iso: string): string {
  const parts = toJalaliDate(iso);
  return parts ? formatJalaliMonthLabel(parts.year, parts.month) : iso;
}

export function BudgetProgressCard({
  budgets,
  pending,
}: BudgetProgressCardProps) {
  const rows = budgets?.results ?? [];
  const monthLabel = budgets?.month ? formatBudgetMonth(budgets.month) : undefined;

  return (
    <ReportCard
      title="پیشرفت بودجه‌ها"
      description={monthLabel ? `بودجه ${monthLabel}` : "وضعیت بودجه‌های ماه"}
      action={
        <Link
          to="/budgets"
          className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
        >
          مدیریت بودجه‌ها
          <ArrowLeft size={13} />
        </Link>
      }
    >
      {pending ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} height={64} radius="md" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center">
          <PiggyBank size={22} className="text-slate-400" />
          <Text size="sm" c="dimmed">
            بودجه‌ای برای این ماه تعریف نشده است.
          </Text>
          <Link
            to="/budgets"
            className="text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            تعریف بودجه
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {budgets && budgets.total_amount > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs">
              <Text size="xs" c="dimmed">
                مجموع مصرف بودجه‌ها
              </Text>
              <Text size="xs" fw={700} className="text-right tabular-nums text-slate-800">
                {formatCurrency(budgets.total_spent)} از{" "}
                {formatCurrency(budgets.total_amount)} تومان
              </Text>
            </div>
          )}

          <div className="space-y-4">
            {rows.map((row) => {
              const style = STATUS_STYLE[row.status];
              const barValue = Math.min(
                100,
                Math.max(0, row.utilization_percent),
              );
              const name = row.category_name ?? "کل هزینه‌ها";

              return (
                <div key={row.budget_id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <Text
                        size="sm"
                        fw={600}
                        lineClamp={1}
                        className="text-slate-900"
                      >
                        {name}
                      </Text>
                      <Badge
                        size="xs"
                        variant="light"
                        color={style.badgeColor}
                        radius="sm"
                      >
                        {style.label}
                      </Badge>
                    </div>

                    <Text
                      size="xs"
                      fw={700}
                      className="shrink-0 text-right tabular-nums text-slate-700"
                    >
                      {formatPercentValue(row.utilization_percent)}
                    </Text>
                  </div>

                  <Progress
                    value={barValue}
                    size={7}
                    radius="xl"
                    color={style.barColor}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <Text size="xs" c="dimmed" className="tabular-nums">
                      مصرف: {formatCurrency(row.spent)} از{" "}
                      {formatCurrency(row.amount)} تومان
                    </Text>
                    <Text
                      size="xs"
                      fw={600}
                      className={`text-right tabular-nums ${
                        row.remaining < 0
                          ? "text-rose-600"
                          : "text-emerald-700"
                      }`}
                    >
                      {row.remaining < 0 ? "اضافه‌خرج: " : "باقی‌مانده: "}
                      {formatCurrency(row.remaining, { showSign: true })} تومان
                    </Text>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </ReportCard>
  );
}
