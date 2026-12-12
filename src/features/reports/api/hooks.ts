import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { queryKeys } from "@/lib/query-keys";
import { reportApi } from "./index";
import type {
  CashflowReportQuery,
  DashboardReportQuery,
  ReportFilterQuery,
} from "../types";

const STALE_TIME = 1000 * 60; // 1 minute

function shouldRetryReportError(failureCount: number, error: unknown): boolean {
  if (error instanceof AxiosError) {
    const status = error.response?.status;
    // Never retry client/auth/permission errors (401 is handled once by axios).
    if (status === 400 || status === 401 || status === 403 || status === 404) {
      return false;
    }
  }
  return failureCount < 1;
}

export const useDashboardReport = (
  params: DashboardReportQuery,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: queryKeys.reports.dashboard(params),
    queryFn: ({ signal }) => reportApi.dashboard(params, signal),
    staleTime: STALE_TIME,
    retry: shouldRetryReportError,
    enabled: options?.enabled ?? true,
  });
};

export const useSummaryReport = (
  params: ReportFilterQuery,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: queryKeys.reports.summary(params),
    queryFn: ({ signal }) => reportApi.summary(params, signal),
    staleTime: STALE_TIME,
    retry: shouldRetryReportError,
    enabled: options?.enabled ?? true,
  });
};

export const useCashflowReport = (
  params: CashflowReportQuery,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: queryKeys.reports.cashflow(params),
    queryFn: ({ signal }) => reportApi.cashflow(params, signal),
    staleTime: STALE_TIME,
    retry: shouldRetryReportError,
    enabled: options?.enabled ?? true,
  });
};
