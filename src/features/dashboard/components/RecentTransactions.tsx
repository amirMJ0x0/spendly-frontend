import { Link } from "@tanstack/react-router";
import { Alert, Badge, Button, Skeleton, Stack, Text } from "@mantine/core";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  ReceiptText,
} from "lucide-react";
import { ReportCard } from "@/features/reports";
import { useTransactions } from "@/features/transactions";
import { extractErrorMessage } from "@/lib/errors";
import { formatCurrency } from "@/lib/format";
import { formatJalaliDate } from "@/lib/jalali";

/** Latest activity, whatever its type: the dashboard's answer to "what happened". */
export function RecentTransactions() {
  const { data, isPending, isError, error, refetch } = useTransactions({
    page: 1,
    page_size: 6,
  });
  const transactions = data?.results ?? [];

  return (
    <ReportCard
      title="آخرین تراکنش‌ها"
      description="شش تراکنش اخیر"
      action={
        <Link
          to="/transactions"
          className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
        >
          همه تراکنش‌ها
          <ArrowLeft size={13} />
        </Link>
      }
    >
      {isPending ? (
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} height={46} radius="md" />
          ))}
        </div>
      ) : isError ? (
        <Alert color="red" title="خطا در دریافت تراکنش‌های اخیر" radius="lg">
          <Stack gap="xs" align="flex-start">
            <Text size="sm">{extractErrorMessage(error)}</Text>
            <Button
              size="xs"
              variant="light"
              color="red"
              onClick={() => refetch()}
            >
              تلاش دوباره
            </Button>
          </Stack>
        </Alert>
      ) : transactions.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-200 px-4 py-10 text-center">
          <ReceiptText size={22} className="text-slate-400" />
          <Text size="sm" c="dimmed">
            هنوز تراکنشی ثبت نکرده‌اید.
          </Text>
          <Link
            to="/transactions"
            className="text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            ثبت اولین تراکنش
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {transactions.map((transaction) => {
            const isIncome = transaction.type === "INCOME";
            const Icon = isIncome ? ArrowDownLeft : ArrowUpRight;

            return (
              <div
                key={transaction.id}
                className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isIncome
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-rose-50 text-rose-600"
                  }`}
                >
                  <Icon size={17} />
                </span>

                <div className="min-w-0 flex-1">
                  <Text
                    size="sm"
                    fw={600}
                    lineClamp={1}
                    className="text-slate-900"
                  >
                    {transaction.title}
                  </Text>
                  <div className="mt-0.5 flex items-center gap-2">
                    <Badge size="xs" variant="light" color="gray" radius="sm">
                      {transaction.category.name}
                    </Badge>
                    <Text size="xs" c="dimmed">
                      {formatJalaliDate(transaction.transaction_date)}
                    </Text>
                  </div>
                </div>

                <Text
                  size="sm"
                  fw={700}
                  className={`shrink-0 text-right tabular-nums ${
                    isIncome ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {formatCurrency(
                    isIncome ? transaction.amount : -transaction.amount,
                    { showSign: true },
                  )}{" "}
                  <Text span size="xs" fw={400} c="dimmed">
                    تومان
                  </Text>
                </Text>
              </div>
            );
          })}
        </div>
      )}
    </ReportCard>
  );
}
