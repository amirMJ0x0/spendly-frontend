import { apiClient } from "@/lib/axios";
import type { Account, AccountPayload, UpdateAccountPayload } from "../types";

export const accountApi = {
  list: async () => {
    const { data } = await apiClient.get<Account[]>("accounts/");
    return data;
  },

  create: async (payload: AccountPayload) => {
    const { data } = await apiClient.post<Account>("accounts/", payload);
    return data;
  },

  update: async (id: number, payload: UpdateAccountPayload) => {
    const { data } = await apiClient.patch<Account>(
      `accounts/${id}/`,
      payload,
    );
    return data;
  },

  deactivate: async (id: number) => {
    await apiClient.delete(`accounts/${id}/`);
  },
};
