import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import type { TransactionType } from "@/lib/types";
import { categoryApi } from "./index";
import type { UpdateCategoryPayload } from "../types";

// ─────────────────────────────────────────────
// Queries
// ─────────────────────────────────────────────

export const useCategories = (type?: TransactionType) => {
  return useQuery({
    queryKey: queryKeys.categories.list(type),
    queryFn: () => categoryApi.list(type),
    staleTime: 1000 * 60, // 1 minute
  });
};

// ─────────────────────────────────────────────
// Mutations
// ─────────────────────────────────────────────

/**
 * نام دسته‌بندی در فهرست تراکنش‌ها و گزارش‌ها دیده می‌شود،
 * بنابراین آن‌ها هم باید بی‌اعتبار شوند.
 */
const useInvalidateCategoryData = () => {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.categories.all });
    queryClient.invalidateQueries({ queryKey: queryKeys.transactions.all });
    queryClient.invalidateQueries({ queryKey: queryKeys.reports.all });
  };
};

export const useCreateCategory = () => {
  const invalidate = useInvalidateCategoryData();

  return useMutation({
    mutationFn: categoryApi.create,
    onSuccess: invalidate,
  });
};

export const useUpdateCategory = () => {
  const invalidate = useInvalidateCategoryData();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateCategoryPayload }) =>
      categoryApi.update(id, payload),
    onSuccess: invalidate,
  });
};

export const useDeactivateCategory = () => {
  const invalidate = useInvalidateCategoryData();

  return useMutation({
    mutationFn: (id: number) => categoryApi.deactivate(id),
    onSuccess: invalidate,
  });
};
