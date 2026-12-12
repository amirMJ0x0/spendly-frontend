import { Paper, SimpleGrid, Skeleton, Text } from "@mantine/core";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Minus,
  Scale,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { SummaryReport } from "@/features/reports";
import { formatCurrency } from "@/lib/format";
import { formatPercentValue, percentChange } from "../utils/search";

interface SummaryCardsProps {
  current?: SummaryReport;
  previous?: SummaryReport;
  pending: boolean;
}

interface CardSpec {
  key: "income" | "expense" | "net";
  label: string;
  icon: LucideIcon;
  chipClass: string;
  valueClass: string;
  showSign?: boolean;
  /** For expense, an increase is bad (rose); for income/net, an increase is good (emerald). */
  invertDeltaTone?: boolean;
}

function DeltaBadge({
  current,
  previous,
  invertTone = false,
}: {
  current: number;
  previous: number;
  invertTone?: boolean;
}) {
  const diff = current - previous;
  const pct = percentChange(current, previous);

  if (diff === 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500 tabular-nums">
        <Minus size={11} />
        بدون تغییر نسبت به دوره قبل
      </span>
    );
  }

  const isUp = diff > 0;
  const isPositiveOutcome = invertTone ? !isUp : isUp;
  const Icon = isUp ? TrendingUp : TrendingDown;

  const toneClass = isPositiveOutcome
    ? "bg-emerald-50 text-emerald-700"
    : "bg-rose-50 text-rose-700";

  const diffText = `${formatCurrency(diff, { showSign: true })} تومان`;
  const pctText =
    pct !== null
      ? ` (${pct > 0 ? "+" : ""}${formatPercentValue(pct)})`
      : "";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${toneClass}`}
    >
      <Icon size={11} />
      <span>
        {diffText}
        {pctText}
      </span>
    </span>
  );
}

export function SummaryCards({
  current,
  previous,
  pending,
}: SummaryCardsProps) {
  const net = current?.net ?? 0;

  const cards: CardSpec[] = [
    {
      key: "income",
      label: "درآمد دوره",
      icon: ArrowDownLeft,
      chipClass: "bg-emerald-50 text-emerald-600",
      valueClass: "text-emerald-600",
    },
    {
      key: "expense",
      label: "هزینه دوره",
      icon: ArrowUpRight,
      chipClass: "bg-rose-50 text-rose-600",
      valueClass: "text-rose-600",
      invertDeltaTone: true,
    },
    {
      key: "net",
      label: "خالص دوره",
      icon: Scale,
      chipClass:
        net < 0 ? "bg-rose-50 text-rose-600" : "bg-blue-50 text-blue-600",
      valueClass: net < 0 ? "text-rose-600" : "text-blue-600",
      showSign: true,
    },
  ];

  return (
    <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md" mb="md">
      {cards.map((card) => {
        const Icon = card.icon;
        const currentValue = current?.[card.key];
        const previousValue = previous?.[card.key];

        return (
          <Paper
            key={card.key}
            radius="xl"
            withBorder
            p="lg"
            className="border-slate-200 bg-white"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1 text-right">
                <Text size="xs" fw={600} c="dimmed">
                  {card.label}
                </Text>

                {pending ? (
                  <Skeleton height={30} width={140} radius="sm" mt={8} />
                ) : currentValue === undefined ? (
                  <Text fz={24} fw={800} mt={4} className="text-slate-400">
                    —
                  </Text>
                ) : (
                  <Text
                    fz={24}
                    fw={800}
                    mt={4}
                    className={`tabular-nums ${card.valueClass}`}
                  >
                    {formatCurrency(currentValue, { showSign: card.showSign })}{" "}
                    <Text span size="xs" fw={500} c="dimmed">
                      تومان
                    </Text>
                  </Text>
                )}
              </div>

              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${card.chipClass}`}
              >
                <Icon size={20} />
              </div>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3">
              {pending ? (
                <Skeleton height={20} width={160} radius="xl" />
              ) : currentValue !== undefined && previousValue !== undefined ? (
                <DeltaBadge
                  current={currentValue}
                  previous={previousValue}
                  invertTone={card.invertDeltaTone}
                />
              ) : (
                <Text size="xs" c="dimmed">
                  —
                </Text>
              )}
            </div>
          </Paper>
        );
      })}
    </SimpleGrid>
  );
}
