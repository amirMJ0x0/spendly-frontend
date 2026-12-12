import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { budgetApi } from "./index";
import type { BudgetPayload, UpdateBudgetPayload } from "../types";

// ─────────────────────────────────────────────
// Queries
// ─────────────────────────────────────────────

export const useBudgetProgress = (month: string) => {
  return useQuery({
    queryKey: queryKeys.reports.budgetProgress(month),
    queryFn: ({ signal }) => budgetApi.progressReport(month, signal),
    staleTime: 1000 * 60, // 1 minute
  });
};

// ─────────────────────────────────────────────
// Mutations
// ─────────────────────────────────────────────

const useInvalidateBudgetData = () => {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.budgets.all });
    queryClient.invalidateQueries({ queryKey: queryKeys.reports.all });
  };
};

export const useCreateBudget = () => {
  const invalidate = useInvalidateBudgetData();

  return useMutation({
    mutationFn: (payload: BudgetPayload) => budgetApi.create(payload),
    onSuccess: invalidate,
  });
};

export const useUpdateBudget = () => {
  const invalidate = useInvalidateBudgetData();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateBudgetPayload }) =>
      budgetApi.update(id, payload),
    onSuccess: invalidate,
  });
};

export const useDeleteBudget = () => {
  const invalidate = useInvalidateBudgetData();

  return useMutation({
    mutationFn: (id: number) => budgetApi.remove(id),
    onSuccess: invalidate,
  });
};
