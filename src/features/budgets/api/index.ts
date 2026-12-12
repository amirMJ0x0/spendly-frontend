import { apiClient } from "@/lib/axios";
import type { BudgetProgressReport } from "@/features/reports";
import type { Budget, BudgetPayload, UpdateBudgetPayload } from "../types";

export const budgetApi = {
  progressReport: async (month: string, signal?: AbortSignal) => {
    const { data } = await apiClient.get<BudgetProgressReport>(
      "reports/budget-progress/",
      { params: { month }, signal },
    );
    return data;
  },

  create: async (payload: BudgetPayload) => {
    const { data } = await apiClient.post<Budget>("budgets/", payload);
    return data;
  },

  update: async (id: number, payload: UpdateBudgetPayload) => {
    const { data } = await apiClient.patch<Budget>(`budgets/${id}/`, payload);
    return data;
  },

  remove: async (id: number) => {
    await apiClient.delete(`budgets/${id}/`);
  },
};
