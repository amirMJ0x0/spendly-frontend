import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import type { TransactionsFilterParams } from "@/lib/query-keys";
import { transactionApi } from "./index";
import type { TransactionPayload, UpdateTransactionPayload } from "../types";

// ─────────────────────────────────────────────
// Queries
// ─────────────────────────────────────────────

export const useTransactions = (filters: TransactionsFilterParams = {}) => {
  return useQuery({
    queryKey: queryKeys.transactions.list(filters),
    queryFn: () => transactionApi.list(filters),
    staleTime: 1000 * 30,
    // Keep the previous page visible while the next one loads
    placeholderData: keepPreviousData,
  });
};

// ─────────────────────────────────────────────
// Mutations
// ─────────────────────────────────────────────

/**
 * هر تغییر در تراکنش‌ها موجودی حساب‌ها و همه گزارش‌های
 * بازه‌ای را تحت تأثیر قرار می‌دهد.
 */
const useInvalidateTransactionData = () => {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.transactions.all });
    queryClient.invalidateQueries({ queryKey: queryKeys.accounts.all });
    queryClient.invalidateQueries({ queryKey: queryKeys.reports.all });
  };
};

export const useCreateTransaction = () => {
  const invalidate = useInvalidateTransactionData();

  return useMutation({
    mutationFn: (payload: TransactionPayload) => transactionApi.create(payload),
    onSuccess: invalidate,
  });
};

export const useUpdateTransaction = () => {
  const invalidate = useInvalidateTransactionData();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: UpdateTransactionPayload;
    }) => transactionApi.update(id, payload),
    onSuccess: invalidate,
  });
};

export const useDeleteTransaction = () => {
  const invalidate = useInvalidateTransactionData();

  return useMutation({
    mutationFn: (id: number) => transactionApi.remove(id),
    onSuccess: invalidate,
  });
};

export const useRestoreTransaction = () => {
  const invalidate = useInvalidateTransactionData();

  return useMutation({
    mutationFn: (id: number) => transactionApi.restore(id),
    onSuccess: invalidate,
  });
};
