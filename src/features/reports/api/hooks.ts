import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { reportApi } from "./index";
import type { DateRangeQuery } from "../types";

export const useSummaryReport = (params: DateRangeQuery) => {
  return useQuery({
    queryKey: queryKeys.reports.summary(params),
    queryFn: () => reportApi.summary(params),
    staleTime: 1000 * 60, // 1 minute
  });
};
