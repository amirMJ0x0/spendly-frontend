import { useState } from "react";
import {
  ActionIcon,
  Alert,
  Badge,
  Button,
  Group,
  Paper,
  Progress,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  ThemeIcon,
  Tooltip,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { getRouteApi } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Pencil,
  PiggyBank,
  Plus,
  Trash2,
} from "lucide-react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  STATUS_STYLE,
  type BudgetProgressReportRow,
  type BudgetStatus,
} from "@/features/reports";
import { extractErrorMessage } from "@/lib/errors";
import { formatCurrency, formatPercentValue } from "@/lib/format";
import { toPersianDigits } from "@/lib/jalali";
import { useBudgetProgress, useDeleteBudget } from "../api/hooks";
import type { EditableBudget } from "../types";
import {
  currentBudgetApiMonth,
  formatBudgetJalaliMonthLabel,
  shiftBudgetApiMonth,
} from "../utils/month";
import { BudgetFormModal } from "./BudgetFormModal";

const budgetsRoute = getRouteApi("/_authenticated/budgets");

function overallStatus(spent: number, amount: number): BudgetStatus {
  if (amount <= 0) return spent > 0 ? "EXCEEDED" : "OK";
  const ratio = (spent / amount) * 100;
  if (ratio >= 100) return "EXCEEDED";
  if (ratio >= 80) return "WARNING";
  return "OK";
}

export function BudgetsPage() {
  const search = budgetsRoute.useSearch();
  const navigate = budgetsRoute.useNavigate();

  const currentMonth = currentBudgetApiMonth();
  const selectedMonth = search.month ?? currentMonth;
  const isCurrentMonth = selectedMonth === currentMonth;

  const {
    data: report,
    isPending,
    isError,
    error,
    refetch,
  } = useBudgetProgress(selectedMonth);

  const deleteBudget = useDeleteBudget();

  const [formOpened, { open: openForm, close: closeForm }] =
    useDisclosure(false);
  const [editingBudget, setEditingBudget] = useState<EditableBudget | null>(
    null,
  );
  const [deletingBudget, setDeletingBudget] =
    useState<BudgetProgressReportRow | null>(null);

  const setSelectedMonth = (nextMonth: string) => {
    void navigate({
      search: (prev) => ({ ...prev, month: nextMonth }),
      replace: true,
    });
  };

  const openCreate = () => {
    setEditingBudget(null);
    openForm();
  };

  const openEdit = (row: BudgetProgressReportRow) => {
    setEditingBudget({
      id: row.budget_id,
      category: row.category_id,
      categoryName: row.category_name,
      amount: row.amount,
      month: report?.month ?? selectedMonth,
    });
    openForm();
  };

  const handleDelete = async () => {
    if (!deletingBudget) return;

    await deleteBudget.mutateAsync(deletingBudget.budget_id);
    notifications.show({
      title: "موفق",
      message: "بودجه حذف شد.",
      color: "green",
    });
  };

  const rows = report?.results ?? [];
  const monthLabel = formatBudgetJalaliMonthLabel(selectedMonth);

  const totalAmount = report?.total_amount ?? 0;
  const totalSpent = report?.total_spent ?? 0;
  const totalRemaining = totalAmount - totalSpent;
  const totalUtilization =
    totalAmount > 0 ? (totalSpent / totalAmount) * 100 : 0;
  const summaryStyle = STATUS_STYLE[overallStatus(totalSpent, totalAmount)];

  return (
    <div>
      <PageHeader
        title="بودجه‌ها"
        description="برای هزینه‌های ماهانه خود سقف تعیین کنید و روند مصرف آن‌ها را بررسی کنید."
        actions={
          <Button leftSection={<Plus size={16} />} onClick={openCreate}>
            بودجه جدید
          </Button>
        }
      />

      <Stack gap="lg">
        <Paper
          p="md"
          radius="xl"
          withBorder
          className="border-slate-200 bg-white"
        >
          <Group justify="space-between" align="center" wrap="wrap" gap="sm">
            <Group gap="xs" wrap="nowrap">
              <ActionIcon
                variant="light"
                color="gray"
                radius="md"
                size="lg"
                aria-label="ماه قبل"
                onClick={() =>
                  setSelectedMonth(shiftBudgetApiMonth(selectedMonth, -1))
                }
              >
                <ChevronRight size={18} />
              </ActionIcon>

              <div className="min-w-[140px] px-2 text-center">
                <Text size="sm" fw={700} className="text-slate-900">
                  {monthLabel}
                </Text>
              </div>

              <ActionIcon
                variant="light"
                color="gray"
                radius="md"
                size="lg"
                aria-label="ماه بعد"
                onClick={() =>
                  setSelectedMonth(shiftBudgetApiMonth(selectedMonth, 1))
                }
              >
                <ChevronLeft size={18} />
              </ActionIcon>
            </Group>

            {!isCurrentMonth && (
              <Button
                size="xs"
                variant="subtle"
                onClick={() => setSelectedMonth(currentMonth)}
              >
                بازگشت به ماه جاری
              </Button>
            )}
          </Group>
        </Paper>

        {isPending && (
          <Stack gap="lg">
            <Skeleton height={116} radius="xl" />
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} height={176} radius="xl" />
              ))}
            </SimpleGrid>
          </Stack>
        )}

        {isError && (
          <Alert color="red" title="خطا در دریافت بودجه‌ها" radius="lg">
            <Stack gap="sm" align="flex-start">
              <Text size="sm">{extractErrorMessage(error)}</Text>
              <Button size="xs" variant="light" onClick={() => refetch()}>
                تلاش دوباره
              </Button>
            </Stack>
          </Alert>
        )}

        {!isPending && !isError && rows.length === 0 && (
          <EmptyState
            icon={PiggyBank}
            title={`بودجه‌ای برای ${monthLabel} ثبت نشده است`}
            description="برای مدیریت بهتر هزینه‌ها، یک بودجه ماهانه برای کل هزینه‌ها یا یک دسته‌بندی تعریف کنید."
            action={
              <Button leftSection={<Plus size={16} />} onClick={openCreate}>
                تعریف بودجه
              </Button>
            }
          />
        )}

        {!isPending && !isError && report && rows.length > 0 && (
          <Stack gap="lg">
            <Paper
              p="lg"
              radius="xl"
              withBorder
              className="border-slate-200 bg-white"
            >
              <Stack gap="sm">
                <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
                  <div>
                    <Text size="xs" c="dimmed">
                      مجموع مصرف بودجه‌ها
                    </Text>
                    <Text
                      fz={22}
                      fw={800}
                      mt={2}
                      className="tabular-nums text-slate-900"
                    >
                      {formatCurrency(totalSpent)}{" "}
                      <Text span size="sm" fw={500} c="dimmed">
                        از {formatCurrency(totalAmount)} تومان
                      </Text>
                    </Text>
                  </div>

                  <div>
                    <Text size="xs" c="dimmed">
                      {totalRemaining < 0 ? "اضافه‌خرج کل" : "باقی‌مانده کل"}
                    </Text>
                    <Text
                      fz={22}
                      fw={800}
                      mt={2}
                      className={`tabular-nums ${
                        totalRemaining < 0
                          ? "text-rose-600"
                          : "text-emerald-700"
                      }`}
                    >
                      {formatCurrency(totalRemaining, { showSign: true })}{" "}
                      <Text span size="sm" fw={500} c="dimmed">
                        تومان
                      </Text>
                    </Text>
                  </div>

                  <div>
                    <Text size="xs" c="dimmed">
                      تعداد بودجه‌های این ماه
                    </Text>
                    <Group gap="xs" mt={4} align="center">
                      <Text
                        fz={22}
                        fw={800}
                        className="tabular-nums text-slate-900"
                      >
                        {toPersianDigits(rows.length)}
                      </Text>
                      <Badge
                        size="sm"
                        variant="light"
                        color={summaryStyle.badgeColor}
                        radius="sm"
                      >
                        {formatPercentValue(totalUtilization)} مصرف
                      </Badge>
                    </Group>
                  </div>
                </SimpleGrid>

                <Progress
                  value={Math.min(100, Math.max(0, totalUtilization))}
                  size={8}
                  radius="xl"
                  color={summaryStyle.barColor}
                />
              </Stack>
            </Paper>

            <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
              {rows.map((row) => {
                const style = STATUS_STYLE[row.status];
                const barValue = Math.min(
                  100,
                  Math.max(0, row.utilization_percent),
                );
                const name = row.category_name ?? "کل هزینه‌ها";

                return (
                  <Paper
                    key={row.budget_id}
                    p="lg"
                    radius="xl"
                    withBorder
                    className="border-slate-200 bg-white"
                  >
                    <Stack gap="md">
                      <Group
                        justify="space-between"
                        align="flex-start"
                        wrap="nowrap"
                        gap="xs"
                      >
                        <Group gap="sm" wrap="nowrap" className="min-w-0">
                          <ThemeIcon
                            size={38}
                            radius="xl"
                            variant="light"
                            color={style.badgeColor}
                            className="shrink-0"
                          >
                            <PiggyBank size={18} />
                          </ThemeIcon>
                          <div className="min-w-0">
                            <Text
                              fw={700}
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
                              mt={4}
                            >
                              {style.label}
                            </Badge>
                          </div>
                        </Group>

                        <Group gap={4} wrap="nowrap" className="shrink-0">
                          <Tooltip label="ویرایش">
                            <ActionIcon
                              variant="subtle"
                              color="gray"
                              aria-label={`ویرایش بودجه ${name}`}
                              onClick={() => openEdit(row)}
                            >
                              <Pencil size={15} />
                            </ActionIcon>
                          </Tooltip>
                          <Tooltip label="حذف">
                            <ActionIcon
                              variant="subtle"
                              color="red"
                              aria-label={`حذف بودجه ${name}`}
                              onClick={() => setDeletingBudget(row)}
                            >
                              <Trash2 size={15} />
                            </ActionIcon>
                          </Tooltip>
                        </Group>
                      </Group>

                      <div className="space-y-1.5">
                        <Group justify="space-between" gap="xs">
                          <Text size="xs" c="dimmed">
                            درصد مصرف
                          </Text>
                          <Text
                            size="xs"
                            fw={700}
                            className="tabular-nums text-slate-700"
                          >
                            {formatPercentValue(row.utilization_percent)}
                          </Text>
                        </Group>
                        <Progress
                          value={barValue}
                          size={8}
                          radius="xl"
                          color={style.barColor}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                        <Text size="xs" c="dimmed" className="tabular-nums">
                          مصرف: {formatCurrency(row.spent)} از{" "}
                          {formatCurrency(row.amount)} تومان
                        </Text>
                        <Text
                          size="xs"
                          fw={700}
                          className={`tabular-nums ${
                            row.remaining < 0
                              ? "text-rose-600"
                              : "text-emerald-700"
                          }`}
                        >
                          {row.remaining < 0 ? "اضافه‌خرج: " : "باقی‌مانده: "}
                          {formatCurrency(row.remaining, { showSign: true })}{" "}
                          تومان
                        </Text>
                      </div>
                    </Stack>
                  </Paper>
                );
              })}
            </SimpleGrid>
          </Stack>
        )}
      </Stack>

      <BudgetFormModal
        opened={formOpened}
        onClose={closeForm}
        budget={editingBudget}
        defaultMonth={selectedMonth}
        onSaved={(savedMonth) => {
          if (savedMonth !== selectedMonth) {
            setSelectedMonth(savedMonth);
          }
        }}
      />

      <ConfirmDialog
        opened={Boolean(deletingBudget)}
        onClose={() => setDeletingBudget(null)}
        title="حذف بودجه"
        description={
          deletingBudget
            ? `آیا از حذف بودجه «${deletingBudget.category_name ?? "کل هزینه‌ها"}» برای ${monthLabel} مطمئن هستید؟`
            : undefined
        }
        confirmLabel="حذف بودجه"
        onConfirm={handleDelete}
      />
    </div>
  );
}
