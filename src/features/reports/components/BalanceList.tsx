import { Link } from "@tanstack/react-router";
import { Progress, Skeleton, Text } from "@mantine/core";
import { ArrowLeft, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { toPersianDigits } from "@/lib/jalali";
import type { AccountBalanceReportRow } from "../types";
import { ReportCard } from "./ReportCard";

interface BalanceListProps {
  rows: AccountBalanceReportRow[];
  pending: boolean;
}

export function BalanceList({ rows, pending }: BalanceListProps) {
  const totalBalance = rows.reduce((sum, row) => sum + row.balance, 0);
  // Shares are drawn against positive balances so a negative account doesn't distort the bars.
  const positiveTotal = rows.reduce(
    (sum, row) => (row.balance > 0 ? sum + row.balance : sum),
    0,
  );

  return (
    <ReportCard
      title="موجودی حساب‌ها"
      description={
        pending ? undefined : `${toPersianDigits(rows.length)} حساب فعال`
      }
      action={
        <Link
          to="/accounts"
          className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
        >
          مدیریت حساب‌ها
          <ArrowLeft size={13} />
        </Link>
      }
    >
      {pending ? (
        <div className="space-y-3">
          <Skeleton height={54} radius="md" />
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} height={42} radius="md" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center">
          <Wallet size={22} className="text-slate-400" />
          <Text size="sm" c="dimmed">
            هنوز حساب فعالی ندارید.
          </Text>
          <Link
            to="/accounts"
            className="text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            ایجاد حساب
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 rounded-xl bg-blue-50/70 px-3.5 py-3">
            <Text size="xs" fw={600} className="text-blue-800">
              مجموع موجودی کل
            </Text>
            <Text
              size="md"
              fw={800}
              className={`text-right tabular-nums ${
                totalBalance < 0 ? "text-rose-600" : "text-blue-700"
              }`}
            >
              {formatCurrency(totalBalance)}{" "}
              <Text span size="xs" fw={500} className="text-blue-700/80">
                تومان
              </Text>
            </Text>
          </div>

          <div className="space-y-3.5">
            {rows.map((row) => {
              const share =
                positiveTotal > 0 && row.balance > 0
                  ? (row.balance / positiveTotal) * 100
                  : 0;

              return (
                <div key={row.account_id}>
                  <div className="mb-1.5 flex items-center justify-between gap-3">
                    <Text
                      size="sm"
                      fw={600}
                      lineClamp={1}
                      className="text-slate-800"
                    >
                      {row.name}
                    </Text>
                    <Text
                      size="sm"
                      fw={700}
                      className={`shrink-0 text-right tabular-nums ${
                        row.balance < 0 ? "text-rose-600" : "text-slate-900"
                      }`}
                    >
                      {formatCurrency(row.balance)}{" "}
                      <Text span size="xs" fw={400} c="dimmed">
                        تومان
                      </Text>
                    </Text>
                  </div>
                  <Progress
                    value={share}
                    size={6}
                    radius="xl"
                    color={row.balance < 0 ? "red.5" : "blue.6"}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </ReportCard>
  );
}
