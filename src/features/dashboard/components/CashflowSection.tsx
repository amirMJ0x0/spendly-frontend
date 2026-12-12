import { BarChart } from "@mantine/charts";
import { Alert, Button, SegmentedControl, Skeleton, Stack, Text } from "@mantine/core";
import { Lock } from "lucide-react";
import { ReportCard, type CashflowGranularity, type CashflowReport } from "@/features/reports";
import { formatCompactNumber, formatCurrency } from "@/lib/format";
import {
  describeReportError,
  formatCashflowBucketLabel,
} from "../utils/search";

interface CashflowSectionProps {
  data?: CashflowReport;
  pending: boolean;
  isError: boolean;
  error: unknown;
  granularity: CashflowGranularity;
  onGranularityChange: (granularity: CashflowGranularity) => void;
  onRetry: () => void;
}

const GRANULARITY_OPTIONS: Array<{ label: string; value: CashflowGranularity }> = [
  { label: "روزانه", value: "day" },
  { label: "هفتگی", value: "week" },
  { label: "ماهانه", value: "month" },
];

const GRANULARITY_LABEL: Record<CashflowGranularity, string> = {
  day: "روند روزانه درآمد و هزینه",
  week: "روند هفتگی (شروع هفته: شنبه)",
  month: "روند ماهانه درآمد و هزینه",
};

const SERIES = [
  { name: "income", label: "درآمد", color: "teal.6" },
  { name: "expense", label: "هزینه", color: "red.6" },
];

export function CashflowSection({
  data,
  pending,
  isError,
  error,
  granularity,
  onGranularityChange,
  onRetry,
}: CashflowSectionProps) {
  const activeGranularity = data?.granularity ?? granularity;
  const rows = data?.results ?? [];

  const points = rows.map((row) => ({
    label: formatCashflowBucketLabel(row.date, activeGranularity),
    income: row.income,
    expense: row.expense,
  }));

  const isEmpty =
    !pending &&
    !isError &&
    (points.length === 0 ||
      points.every((point) => point.income === 0 && point.expense === 0));

  const errorDetails = isError ? describeReportError(error) : null;

  return (
    <ReportCard
      title="جریان نقدی"
      description={GRANULARITY_LABEL[activeGranularity]}
      action={
        <SegmentedControl
          size="xs"
          radius="md"
          color="blue"
          value={granularity}
          data={GRANULARITY_OPTIONS}
          onChange={(next) => onGranularityChange(next as CashflowGranularity)}
        />
      }
    >
      {pending ? (
        <Skeleton height={280} radius="md" />
      ) : errorDetails ? (
        errorDetails.isForbidden ? (
          <div className="flex h-[280px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 px-4 text-center">
            <Lock size={22} className="text-slate-400" />
            <Text size="sm" fw={600} className="text-slate-700">
              عدم دسترسی
            </Text>
            <Text size="xs" c="dimmed">
              {errorDetails.message}
            </Text>
          </div>
        ) : (
          <Alert color="red" title="خطا در دریافت جریان نقدی" radius="lg">
            <Stack gap="xs" align="flex-start">
              <Text size="sm">{errorDetails.message}</Text>
              {errorDetails.fieldErrors.map((item) => (
                <Text key={item.field} size="xs" c="red.9">
                  {item.field}: {item.message}
                </Text>
              ))}
              <Button size="xs" variant="light" color="red" onClick={onRetry}>
                تلاش دوباره
              </Button>
            </Stack>
          </Alert>
        )
      ) : isEmpty ? (
        <div className="flex h-[280px] flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-slate-200 px-4 text-center">
          <Text size="sm" fw={600} className="text-slate-700">
            تراکنشی در این بازه ثبت نشده است
          </Text>
          <Text size="xs" c="dimmed">
            پس از ثبت درآمد یا هزینه، نمودار جریان نقدی اینجا نمایش داده می‌شود.
          </Text>
        </div>
      ) : (
        <BarChart
          h={280}
          data={points}
          dataKey="label"
          withLegend
          legendProps={{ verticalAlign: "top", align: "left", height: 32 }}
          series={SERIES}
          barProps={{ radius: 3 }}
          xAxisProps={{ reversed: true }}
          yAxisProps={{ tickFormatter: formatCompactNumber, width: 58 }}
          valueFormatter={(value) => `${formatCurrency(value)} تومان`}
          gridAxis="y"
        />
      )}
    </ReportCard>
  );
}
