import { apiClient } from "@/lib/axios";
import type { TransactionType } from "@/lib/types";
import type {
  Category,
  CategoryPayload,
  UpdateCategoryPayload,
} from "../types";

export const categoryApi = {
  list: async (type?: TransactionType) => {
    const { data } = await apiClient.get<Category[]>("categories/", {
      params: type ? { type } : undefined,
    });
    return data;
  },

  create: async (payload: CategoryPayload) => {
    const { data } = await apiClient.post<Category>("categories/", payload);
    return data;
  },

  update: async (id: number, payload: UpdateCategoryPayload) => {
    const { data } = await apiClient.patch<Category>(
      `categories/${id}/`,
      payload,
    );
    return data;
  },

  deactivate: async (id: number) => {
    await apiClient.delete(`categories/${id}/`);
  },
};
