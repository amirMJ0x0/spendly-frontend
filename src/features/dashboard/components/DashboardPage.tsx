import { Alert, Button, Grid, Paper, Stack, Text } from "@mantine/core";
import { getRouteApi, Link } from "@tanstack/react-router";
import { CalendarX2, Lock, Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { useAccounts } from "@/features/accounts";
import { useCategories } from "@/features/categories";
import {
  BalanceList,
  useCashflowReport,
  useDashboardReport,
  type CashflowGranularity,
} from "@/features/reports";
import { formatJalaliDate } from "@/lib/jalali";
import type { TransactionType } from "@/lib/types";
import {
  defaultGranularityForRange,
  describeReportError,
  resolvePresetRange,
  type DashboardSearch,
  type DatePreset,
} from "../utils/search";
import { BudgetProgressCard } from "./BudgetProgressCard";
import { CashflowSection } from "./CashflowSection";
import { DashboardFilters } from "./DashboardFilters";
import { ExpenseBreakdownCard } from "./ExpenseBreakdownCard";
import { RecentTransactions } from "./RecentTransactions";
import { SummaryCards } from "./SummaryCards";

const dashboardRoute = getRouteApi("/_authenticated/dashboard");

export function DashboardPage() {
  const search = dashboardRoute.useSearch();
  const navigate = dashboardRoute.useNavigate();

  const preset: DatePreset =
    search.preset ??
    (search.date_from && search.date_to ? "custom" : "this_month");

  const defaultRange = resolvePresetRange(
    preset === "custom" ? "this_month" : preset,
  );
  const dateFrom =
    preset === "custom"
      ? (search.date_from ?? defaultRange.date_from)
      : defaultRange.date_from;
  const dateTo =
    preset === "custom"
      ? (search.date_to ?? defaultRange.date_to)
      : defaultRange.date_to;

  const invalidRange = dateFrom > dateTo;

  const granularity: CashflowGranularity =
    search.granularity ?? defaultGranularityForRange(dateFrom, dateTo);

  const reportParams = {
    date_from: dateFrom,
    date_to: dateTo,
    ...(search.account ? { account: search.account } : {}),
    ...(search.category ? { category: search.category } : {}),
    ...(search.type ? { type: search.type } : {}),
  };

  const dashboard = useDashboardReport(reportParams, {
    enabled: !invalidRange,
  });

  const cashflow = useCashflowReport(
    { ...reportParams, granularity },
    { enabled: !invalidRange },
  );

  const { data: accounts = [] } = useAccounts();
  const { data: categories = [] } = useCategories();

  const categoryColors = new Map(
    categories.map((item) => [item.id, item.color]),
  );

  const updateSearch = (patch: Partial<DashboardSearch>) => {
    void navigate({
      search: (prev) => ({ ...prev, ...patch }),
      replace: true,
    });
  };

  const handlePresetChange = (nextPreset: DatePreset) => {
    if (nextPreset === "custom") {
      updateSearch({
        preset: "custom",
        date_from: dateFrom,
        date_to: dateTo,
        granularity: undefined,
      });
      return;
    }

    updateSearch({
      preset: nextPreset,
      date_from: undefined,
      date_to: undefined,
      granularity: undefined,
    });
  };

  const handleCustomDateChange = (nextFrom: string, nextTo: string) => {
    updateSearch({
      preset: "custom",
      date_from: nextFrom,
      date_to: nextTo,
      granularity: undefined,
    });
  };

  const handleGranularityChange = (nextGranularity: CashflowGranularity) => {
    updateSearch({ granularity: nextGranularity });
  };

  const handleAccountChange = (account?: number) => {
    updateSearch({ account });
  };

  const handleCategoryChange = (category?: number) => {
    updateSearch({ category });
  };

  const handleTypeChange = (type?: TransactionType) => {
    // Clear category if it no longer matches the chosen transaction type.
    const selectedCategory = categories.find(
      (item) => item.id === search.category,
    );
    const keepCategory =
      !type || !selectedCategory || selectedCategory.type === type
        ? search.category
        : undefined;

    updateSearch({ type, category: keepCategory });
  };

  const handleResetFilters = () => {
    updateSearch({ account: undefined, category: undefined, type: undefined });
  };

  const dashboardError = dashboard.isError
    ? describeReportError(dashboard.error)
    : null;

  const displayFrom = dashboard.data?.from ?? dateFrom;
  const displayTo = dashboard.data?.to ?? dateTo;
  const description = invalidRange
    ? "بازه تاریخ نامعتبر است"
    : `${formatJalaliDate(displayFrom)} تا ${formatJalaliDate(displayTo)}`;

  return (
    <div>
      <PageHeader
        title="داشبورد"
        description={description}
        actions={
          <Link
            to="/transactions"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Plus size={15} />
            افزودن تراکنش
          </Link>
        }
      />

      {/* 1. Date range & filter controls */}
      <DashboardFilters
        preset={preset}
        dateFrom={dateFrom}
        dateTo={dateTo}
        invalidRange={invalidRange}
        account={search.account}
        category={search.category}
        type={search.type}
        accounts={accounts}
        categories={categories}
        onPresetChange={handlePresetChange}
        onCustomDateChange={handleCustomDateChange}
        onAccountChange={handleAccountChange}
        onCategoryChange={handleCategoryChange}
        onTypeChange={handleTypeChange}
        onResetFilters={handleResetFilters}
      />

      {invalidRange ? (
        <Paper
          radius="xl"
          withBorder
          p="xl"
          className="border-slate-200 bg-white text-center"
        >
          <div className="mx-auto flex max-w-md flex-col items-center gap-2 py-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <CalendarX2 size={22} />
            </span>
            <Text size="sm" fw={700} className="text-slate-900">
              بازه تاریخ انتخاب‌شده معتبر نیست
            </Text>
            <Text size="xs" c="dimmed">
              تاریخ شروع باید قبل یا برابر تاریخ پایان باشد. پس از اصلاح بازه،
              اطلاعات داشبورد به‌صورت خودکار بارگذاری می‌شود.
            </Text>
          </div>
        </Paper>
      ) : dashboardError ? (
        dashboardError.isForbidden ? (
          <Paper
            radius="xl"
            withBorder
            p="xl"
            className="border-slate-200 bg-white text-center"
          >
            <div className="mx-auto flex max-w-md flex-col items-center gap-2 py-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
                <Lock size={22} />
              </span>
              <Text size="sm" fw={700} className="text-slate-900">
                عدم دسترسی
              </Text>
              <Text size="xs" c="dimmed">
                {dashboardError.message}
              </Text>
            </div>
          </Paper>
        ) : (
          <Alert
            color="red"
            title="خطا در دریافت اطلاعات داشبورد"
            radius="xl"
          >
            <Stack gap="xs" align="flex-start">
              <Text size="sm">{dashboardError.message}</Text>
              {dashboardError.fieldErrors.map((item) => (
                <Text key={item.field} size="xs" c="red.9">
                  {item.field}: {item.message}
                </Text>
              ))}
              <Button
                size="xs"
                variant="light"
                color="red"
                onClick={() => {
                  void dashboard.refetch();
                  if (cashflow.isError) void cashflow.refetch();
                }}
              >
                تلاش دوباره
              </Button>
            </Stack>
          </Alert>
        )
      ) : (
        <>
          {/* 2. Summary cards (income, expense, net vs previous) */}
          <SummaryCards
            current={dashboard.data?.current}
            previous={dashboard.data?.previous}
            pending={dashboard.isPending}
          />

          <Grid gap="md">
            {/* 3. Cashflow chart */}
            <Grid.Col span={12}>
              <CashflowSection
                data={cashflow.data}
                pending={cashflow.isPending}
                isError={cashflow.isError}
                error={cashflow.error}
                granularity={granularity}
                onGranularityChange={handleGranularityChange}
                onRetry={() => cashflow.refetch()}
              />
            </Grid.Col>

            {/* 4. Expense breakdown */}
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <ExpenseBreakdownCard
                rows={dashboard.data?.expense_breakdown ?? []}
                totalExpense={dashboard.data?.current.expense}
                categoryColors={categoryColors}
                pending={dashboard.isPending}
              />
            </Grid.Col>

            {/* 5. Account balances */}
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <BalanceList
                rows={dashboard.data?.account_balances ?? []}
                pending={dashboard.isPending}
              />
            </Grid.Col>

            {/* 6. Budget progress */}
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <BudgetProgressCard
                budgets={dashboard.data?.budgets}
                pending={dashboard.isPending}
              />
            </Grid.Col>

            {/* 7. Recent transactions */}
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <RecentTransactions />
            </Grid.Col>
          </Grid>
        </>
      )}
    </div>
  );
}
