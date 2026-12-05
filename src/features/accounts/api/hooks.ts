import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { accountApi } from "./index";
import type { AccountPayload, UpdateAccountPayload } from "../types";

// ─────────────────────────────────────────────
// Queries
// ─────────────────────────────────────────────

export const useAccounts = () => {
  return useQuery({
    queryKey: queryKeys.accounts.list(),
    queryFn: accountApi.list,
    staleTime: 1000 * 60, // 1 minute
  });
};

// ─────────────────────────────────────────────
// Mutations
// ─────────────────────────────────────────────

/** تغییر موجودی حساب، گزارش‌های موجودی را هم بی‌اعتبار می‌کند */
const useInvalidateAccountData = () => {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.accounts.all });
    queryClient.invalidateQueries({ queryKey: queryKeys.reports.all });
  };
};

export const useCreateAccount = () => {
  const invalidate = useInvalidateAccountData();

  return useMutation({
    mutationFn: (payload: AccountPayload) => accountApi.create(payload),
    onSuccess: invalidate,
  });
};

export const useUpdateAccount = () => {
  const invalidate = useInvalidateAccountData();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateAccountPayload }) =>
      accountApi.update(id, payload),
    onSuccess: invalidate,
  });
};

export const useSetDefaultAccount = () => {
  const invalidate = useInvalidateAccountData();

  return useMutation({
    mutationFn: (accountId: number) =>
      accountApi.update(accountId, { is_default: true }),
    onSuccess: invalidate,
  });
};

export const useDeactivateAccount = () => {
  const invalidate = useInvalidateAccountData();

  return useMutation({
    mutationFn: (id: number) => accountApi.deactivate(id),
    onSuccess: invalidate,
  });
};

