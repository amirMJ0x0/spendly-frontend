import { useMemo, useState } from "react";
import {
  Alert,
  Button,
  Group,
  Pagination,
  Paper,
  Progress,
  Skeleton,
  Stack,
  Text,
} from "@mantine/core";
import { useDebouncedValue, useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { Plus, ReceiptText, RotateCcw, SearchX } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { useAccounts } from "@/features/accounts/api/hooks";
import { useCategories } from "@/features/categories/api/hooks";
import { extractErrorMessage } from "@/lib/errors";
import { toApiDate } from "@/lib/format";
import type { TransactionsFilterParams } from "@/lib/query-keys";
import {
  useDeleteTransaction,
  useRestoreTransaction,
  useTransactions,
} from "../api/hooks";
import type { Transaction } from "../types";
import {
  TransactionFilters,
  type TransactionFilterState,
} from "./TransactionFilters";
import { TransactionFormModal } from "./TransactionFormModal";
import { TransactionSummaryStrip } from "./TransactionSummaryStrip";
import { TransactionTable } from "./TransactionTable";

const PAGE_SIZE = 10;
/** The summary strip spans every transaction until a date range is picked. */
const SUMMARY_START_DATE = "2000-01-01";
const faNumber = new Intl.NumberFormat("fa-IR");

const createEmptyFilters = (): TransactionFilterState => ({
  search: "",
  range: [null, null],
});

export function TransactionsPage() {
  const [filters, setFilters] = useState<TransactionFilterState>(
    createEmptyFilters,
  );
  const [page, setPage] = useState(1);
  const [debouncedSearch] = useDebouncedValue(filters.search, 350);

  const [formOpened, { open: openForm, close: closeForm }] =
    useDisclosure(false);
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);
  const [deletingTransaction, setDeletingTransaction] =
    useState<Transaction | null>(null);

  const { data: accounts } = useAccounts();
  const { data: categories } = useCategories();

  const [rangeFrom, rangeTo] = filters.range;

  const queryParams = useMemo<TransactionsFilterParams>(() => {
    const params: TransactionsFilterParams = { page, page_size: PAGE_SIZE };
    const search = debouncedSearch.trim();

    if (search) params.search = search;
    if (filters.type) params.type = filters.type;
    if (filters.accountId !== undefined) params.account = filters.accountId;
    if (filters.categoryId !== undefined) params.category = filters.categoryId;
    if (rangeFrom && rangeTo) {
      params.date_from = rangeFrom;
      params.date_to = rangeTo;
    }

    return params;
  }, [
    page,
    debouncedSearch,
    filters.type,
    filters.accountId,
    filters.categoryId,
    rangeFrom,
    rangeTo,
  ]);

  // خلاصه همیشه بر اساس بازه زمانی انتخاب‌شده است؛ اگر بازه‌ای انتخاب
  // نشده باشد، از ابتدا تا امروز محاسبه می‌شود.
  const summaryRange = useMemo(
    () => ({
      date_from: rangeFrom && rangeTo ? rangeFrom : SUMMARY_START_DATE,
      date_to: rangeFrom && rangeTo ? rangeTo : toApiDate(new Date()),
    }),
    [rangeFrom, rangeTo],
  );

  const { data, isPending, isError, isFetching, error, refetch } =
    useTransactions(queryParams);

  const deleteTransaction = useDeleteTransaction();
  const restoreTransaction = useRestoreTransaction();

  const transactions = data?.results ?? [];
  const total = data?.count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const firstItem = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const lastItem = Math.min(page * PAGE_SIZE, total);

  const activeFilterCount = [
    filters.search.trim(),
    filters.type,
    filters.accountId,
    filters.categoryId,
    rangeFrom && rangeTo,
  ].filter(Boolean).length;

  const updateFilters = (patch: Partial<TransactionFilterState>) => {
    setFilters((previous) => ({ ...previous, ...patch }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(createEmptyFilters());
    setPage(1);
  };

  const openCreate = () => {
    setEditingTransaction(null);
    openForm();
  };

  const openEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    openForm();
  };

  const handleDelete = async () => {
    if (!deletingTransaction) return;

    const target = deletingTransaction;
    await deleteTransaction.mutateAsync(target.id);

    // اگر آخرین ردیف این صفحه حذف شد، یک صفحه به عقب برگرد
    if (transactions.length === 1 && page > 1) setPage(page - 1);

    const notificationId = `transaction-deleted-${target.id}`;
    notifications.show({
      id: notificationId,
      title: "تراکنش حذف شد",
      color: "green",
      autoClose: 7000,
      message: (
        <Group justify="space-between" gap="sm" wrap="nowrap">
          <Text size="sm">«{target.title}» حذف شد.</Text>
          <Button
            size="compact-xs"
            variant="light"
            color="green"
            onClick={() =>
              restoreTransaction.mutate(target.id, {
                onSuccess: () => notifications.hide(notificationId),
                onError: (err) =>
                  notifications.show({
                    title: "خطا در بازگردانی",
                    message: extractErrorMessage(err),
                    color: "red",
                  }),
              })
            }
          >
            بازگردانی
          </Button>
        </Group>
      ),
    });
  };

  return (
    <div>
      <PageHeader
        title="تراکنش‌ها"
        description="مدیریت و مشاهده تراکنش‌های مالی شما."
        actions={
          <Button leftSection={<Plus size={16} />} onClick={openCreate}>
            افزودن تراکنش
          </Button>
        }
      />

      <TransactionSummaryStrip
        dateFrom={summaryRange.date_from}
        dateTo={summaryRange.date_to}
      />

      <TransactionFilters
        value={filters}
        onChange={updateFilters}
        onReset={resetFilters}
        accounts={accounts ?? []}
        categories={categories ?? []}
        activeCount={activeFilterCount}
      />

      {isPending && (
        <Paper p="md" radius="xl" withBorder className="bg-white">
          <Stack gap="xs">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} height={52} radius="md" />
            ))}
          </Stack>
        </Paper>
      )}

      {isError && (
        <Alert color="red" title="خطا در دریافت تراکنش‌ها" radius="lg">
          <Stack gap="sm" align="flex-start">
            <Text size="sm">{extractErrorMessage(error)}</Text>
            <Button size="xs" variant="light" onClick={() => refetch()}>
              تلاش دوباره
            </Button>
          </Stack>
        </Alert>
      )}

      {!isPending && !isError && transactions.length === 0 && (
        <EmptyState
          icon={activeFilterCount > 0 ? SearchX : ReceiptText}
          title={
            activeFilterCount > 0
              ? "تراکنشی با این فیلترها پیدا نشد"
              : "هنوز تراکنشی ثبت نکرده‌اید"
          }
          description={
            activeFilterCount > 0
              ? "بازه زمانی یا فیلترهای دیگری را امتحان کنید."
              : "اولین درآمد یا هزینه خود را ثبت کنید تا اینجا نمایش داده شود."
          }
          action={
            activeFilterCount > 0 ? (
              <Button
                variant="default"
                leftSection={<RotateCcw size={16} />}
                onClick={resetFilters}
              >
                پاک کردن فیلترها
              </Button>
            ) : (
              <Button leftSection={<Plus size={16} />} onClick={openCreate}>
                ثبت تراکنش
              </Button>
            )
          }
        />
      )}

      {!isPending && !isError && transactions.length > 0 && (
        <Paper
          radius="xl"
          withBorder
          className="overflow-hidden border-slate-200 bg-white"
        >
          {isFetching && <Progress value={100} animated size={3} />}

          <TransactionTable
            transactions={transactions}
            onEdit={openEdit}
            onDelete={setDeletingTransaction}
          />

          <Group
            justify="space-between"
            px="md"
            py="sm"
            gap="sm"
            wrap="wrap"
            className="border-t border-slate-100"
          >
            <Text size="xs" c="dimmed">
              نمایش {faNumber.format(firstItem)} تا {faNumber.format(lastItem)} از{" "}
              {faNumber.format(total)} تراکنش
            </Text>
            <Pagination
              total={totalPages}
              value={page}
              onChange={setPage}
              size="sm"
              radius="md"
              withEdges={totalPages > 7}
            />
          </Group>
        </Paper>
      )}

      <TransactionFormModal
        opened={formOpened}
        onClose={closeForm}
        transaction={editingTransaction}
      />

      <ConfirmDialog
        opened={Boolean(deletingTransaction)}
        onClose={() => setDeletingTransaction(null)}
        title="حذف تراکنش"
        description="تراکنش از فهرست حذف می‌شود و موجودی حساب به‌روز خواهد شد. تا چند لحظه پس از حذف می‌توانید از طریق اعلان آن را بازگردانید."
        confirmLabel="حذف"
        onConfirm={handleDelete}
      />
    </div>
  );
}
