import type { LucideIcon } from "lucide-react";
import { Paper, Skeleton, Text } from "@mantine/core";
import { ArrowDownLeft, ArrowUpRight, Scale } from "lucide-react";
import { useSummaryReport } from "@/features/reports";
import { formatCurrency } from "@/lib/format";

interface TransactionSummaryStripProps {
  dateFrom: string;
  dateTo: string;
}

interface SummaryMetricProps {
  label: string;
  value?: number;
  icon: LucideIcon;
  chipClassName: string;
  valueClassName: string;
  showSign?: boolean;
}

function SummaryMetric({
  label,
  value,
  icon: Icon,
  chipClassName,
  valueClassName,
  showSign,
}: SummaryMetricProps) {
  return (
    <div className="flex items-center gap-3 p-4 sm:p-5">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${chipClassName}`}
      >
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <Text size="xs" c="dimmed">
          {label}
        </Text>
        {value === undefined ? (
          <Skeleton height={26} width={110} radius="sm" mt={4} />
        ) : (
          <Text fz={21} fw={800} className={valueClassName}>
            {formatCurrency(value, { showSign })}{" "}
            <Text span size="xs" fw={500} c="dimmed">
              تومان
            </Text>
          </Text>
        )}
      </div>
    </div>
  );
}

export function TransactionSummaryStrip({
  dateFrom,
  dateTo,
}: TransactionSummaryStripProps) {
  const { data, isPending, isError } = useSummaryReport({
    date_from: dateFrom,
    date_to: dateTo,
  });

  const hasData = !isPending && !isError;
  const netTone =
    hasData && (data?.net ?? 0) < 0 ? "text-rose-600" : "text-blue-600";

  return (
    <Paper
      radius="xl"
      withBorder
      className="mb-4 overflow-hidden border-slate-200 bg-white"
    >
      <div className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-3 sm:divide-x sm:divide-x-reverse sm:divide-y-0">
        <SummaryMetric
          label="درآمد بازه"
          value={hasData ? data?.income : undefined}
          icon={ArrowDownLeft}
          chipClassName="bg-emerald-50 text-emerald-600"
          valueClassName="text-emerald-600"
        />
        <SummaryMetric
          label="هزینه بازه"
          value={hasData ? data?.expense : undefined}
          icon={ArrowUpRight}
          chipClassName="bg-rose-50 text-rose-600"
          valueClassName="text-rose-600"
        />
        <SummaryMetric
          label="خالص بازه"
          value={hasData ? data?.net : undefined}
          icon={Scale}
          chipClassName="bg-blue-50 text-blue-600"
          valueClassName={netTone}
          showSign
        />
      </div>
    </Paper>
  );
}
