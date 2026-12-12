import { DonutChart } from "@mantine/charts";
import { Skeleton, Text } from "@mantine/core";
import { ReportCard, type SpendingBreakdownRow } from "@/features/reports";
import { formatCompactNumber, formatCurrency } from "@/lib/format";
import { toPersianDigits } from "@/lib/jalali";
import { formatPercentValue } from "../utils/search";

interface ExpenseBreakdownCardProps {
  rows: SpendingBreakdownRow[];
  totalExpense?: number;
  categoryColors: Map<number, string>;
  pending: boolean;
}

const PALETTE = [
  "blue.6",
  "cyan.6",
  "teal.6",
  "orange.6",
  "grape.6",
  "gray.5",
];

const DOT_PALETTE = [
  "#228be6",
  "#15aabf",
  "#12b886",
  "#fd7e14",
  "#be4bdb",
  "#868e96",
];

export function ExpenseBreakdownCard({
  rows,
  totalExpense,
  categoryColors,
  pending,
}: ExpenseBreakdownCardProps) {
  const chartData = rows.map((row, index) => {
    const label = row.category_name ?? "دسته‌بندی نشده";
    const color =
      (row.category_id !== null ? categoryColors.get(row.category_id) : undefined) ??
      PALETTE[index % PALETTE.length];
    const dotColor =
      (row.category_id !== null ? categoryColors.get(row.category_id) : undefined) ??
      DOT_PALETTE[index % DOT_PALETTE.length];

    return {
      key: `${row.category_id ?? "uncategorized"}-${index}`,
      name: label,
      value: row.total,
      count: row.transaction_count,
      sharePercent: row.share_percent,
      color,
      dotColor,
    };
  });

  return (
    <ReportCard
      title="تفکیک هزینه‌ها"
      description="پنج دسته‌بندی پرهزینه این بازه"
    >
      {pending ? (
        <div className="flex flex-col items-center gap-4">
          <Skeleton height={168} width={168} radius="100%" />
          <Skeleton height={18} width="85%" radius="sm" />
          <Skeleton height={18} width="75%" radius="sm" />
          <Skeleton height={18} width="65%" radius="sm" />
        </div>
      ) : chartData.length === 0 ? (
        <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-slate-200 px-4 text-center">
          <Text size="sm" c="dimmed">
            هزینه‌ای در این بازه ثبت نشده است.
          </Text>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-between gap-5">
          <DonutChart
            data={chartData.map((item) => ({
              name: item.name,
              value: item.value,
              color: item.color,
            }))}
            size={168}
            thickness={22}
            paddingAngle={2}
            withTooltip
            chartLabel={
              totalExpense && totalExpense > 0
                ? formatCompactNumber(totalExpense)
                : undefined
            }
            valueFormatter={(value) => `${formatCurrency(value)} تومان`}
          />

          <div className="w-full space-y-2.5">
            {chartData.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.dotColor }}
                  />
                  <div className="min-w-0 flex-1">
                    <Text
                      size="sm"
                      fw={600}
                      lineClamp={1}
                      className="text-slate-800"
                    >
                      {item.name}
                    </Text>
                    <Text size="xs" c="dimmed" className="tabular-nums">
                      {toPersianDigits(item.count)} تراکنش
                    </Text>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 text-right">
                  <Text size="xs" fw={700} className="tabular-nums text-slate-900">
                    {formatCurrency(item.value)}{" "}
                    <Text span size="xs" fw={400} c="dimmed">
                      تومان
                    </Text>
                  </Text>
                  <Text
                    size="xs"
                    fw={700}
                    className="w-12 rounded-md bg-slate-50 py-0.5 text-center tabular-nums text-slate-700"
                  >
                    {formatPercentValue(item.sharePercent)}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </ReportCard>
  );
}
