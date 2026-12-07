import { apiClient } from "@/lib/axios";
import type { TransactionsFilterParams } from "@/lib/query-keys";
import type { PaginatedResponse } from "@/lib/types";
import type {
  Transaction,
  TransactionPayload,
  UpdateTransactionPayload,
} from "../types";

export const transactionApi = {
  list: async (params: TransactionsFilterParams = {}) => {
    const { data } = await apiClient.get<PaginatedResponse<Transaction>>(
      "transactions/",
      { params },
    );
    return data;
  },

  create: async (payload: TransactionPayload) => {
    const { data } = await apiClient.post<Transaction>(
      "transactions/",
      payload,
    );
    return data;
  },

  update: async (id: number, payload: UpdateTransactionPayload) => {
    const { data } = await apiClient.patch<Transaction>(
      `transactions/${id}/`,
      payload,
    );
    return data;
  },

  remove: async (id: number) => {
    await apiClient.delete(`transactions/${id}/`);
  },

  restore: async (id: number) => {
    const { data } = await apiClient.post<Transaction>(
      `transactions/${id}/restore/`,
    );
    return data;
  },
};
