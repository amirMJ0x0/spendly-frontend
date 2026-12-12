import { apiClient } from "@/lib/axios";
import type {
  CashflowReport,
  CashflowReportQuery,
  DashboardReport,
  DashboardReportQuery,
  ReportFilterQuery,
  SummaryReport,
} from "../types";

export const reportApi = {
  dashboard: async (params: DashboardReportQuery, signal?: AbortSignal) => {
    const { data } = await apiClient.get<DashboardReport>(
      "reports/dashboard/",
      { params, signal },
    );
    return data;
  },

  summary: async (params: ReportFilterQuery, signal?: AbortSignal) => {
    const { data } = await apiClient.get<SummaryReport>("reports/summary/", {
      params,
      signal,
    });
    return data;
  },

  cashflow: async (params: CashflowReportQuery, signal?: AbortSignal) => {
    const { data } = await apiClient.get<CashflowReport>("reports/cashflow/", {
      params,
      signal,
    });
    return data;
  },
};
