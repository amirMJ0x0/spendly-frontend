import { apiClient } from "@/lib/axios";
import type { DateRangeQuery, SummaryReport } from "../types";

export const reportApi = {
  summary: async (params: DateRangeQuery) => {
    const { data } = await apiClient.get<SummaryReport>("reports/summary/", {
      params,
    });
    return data;
  },
};
