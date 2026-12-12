import { AxiosError } from "axios";
import dayjs from "@/lib/dayjs";
import { extractErrorMessage, extractFieldErrors } from "@/lib/errors";
import {
  JALALI_MONTHS,
  currentJalaliMonth,
  formatJalaliDate,
  formatJalaliMonthLabel,
  jalaliMonthRange,
  shiftJalaliMonth,
  toJalaliDate,
  toPersianDigits,
  todayIso,
} from "@/lib/jalali";
import type { CashflowGranularity } from "@/features/reports";
import type { TransactionType } from "@/lib/types";

export type DatePreset =
  | "this_month"
  | "last_month"
  | "last_7_days"
  | "last_30_days"
  | "custom";

export interface DashboardSearch {
  preset?: DatePreset;
  date_from?: string;
  date_to?: string;
  granularity?: CashflowGranularity;
  account?: number;
  category?: number;
  type?: TransactionType;
}

const VALID_PRESETS = new Set<DatePreset>([
  "this_month",
  "last_month",
  "last_7_days",
  "last_30_days",
  "custom",
]);

const VALID_GRANULARITIES = new Set<CashflowGranularity>([
  "day",
  "week",
  "month",
]);

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function parseIsoDate(raw: unknown): string | undefined {
  if (typeof raw !== "string" || !ISO_DATE_RE.test(raw)) return undefined;
  return dayjs(raw).isValid() ? raw : undefined;
}

function parsePositiveInt(raw: unknown): number | undefined {
  if (typeof raw === "number" && Number.isInteger(raw) && raw > 0) return raw;
  if (typeof raw === "string" && /^\d+$/.test(raw)) {
    const parsed = Number(raw);
    return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : undefined;
  }
  return undefined;
}

export function validateDashboardSearch(
  search: Record<string, unknown>,
): DashboardSearch {
  const preset =
    typeof search.preset === "string" &&
    VALID_PRESETS.has(search.preset as DatePreset)
      ? (search.preset as DatePreset)
      : undefined;

  const keepDates = preset === undefined || preset === "custom";
  const date_from = keepDates ? parseIsoDate(search.date_from) : undefined;
  const date_to = keepDates ? parseIsoDate(search.date_to) : undefined;

  const granularity =
    typeof search.granularity === "string" &&
    VALID_GRANULARITIES.has(search.granularity as CashflowGranularity)
      ? (search.granularity as CashflowGranularity)
      : undefined;

  const account = parsePositiveInt(search.account);
  const category = parsePositiveInt(search.category);

  const type =
    search.type === "INCOME" || search.type === "EXPENSE"
      ? search.type
      : undefined;

  return {
    ...(preset ? { preset } : {}),
    ...(date_from ? { date_from } : {}),
    ...(date_to ? { date_to } : {}),
    ...(granularity ? { granularity } : {}),
    ...(account ? { account } : {}),
    ...(category ? { category } : {}),
    ...(type ? { type } : {}),
  };
}

export function resolvePresetRange(
  preset: Exclude<DatePreset, "custom">,
): { date_from: string; date_to: string } {
  const today = todayIso();

  switch (preset) {
    case "this_month": {
      const monthRange = jalaliMonthRange(currentJalaliMonth(today));
      return { date_from: monthRange.date_from, date_to: today };
    }
    case "last_month": {
      const previousMonth = shiftJalaliMonth(currentJalaliMonth(today), -1);
      return jalaliMonthRange(previousMonth);
    }
    case "last_7_days":
      return {
        date_from: dayjs(today).subtract(6, "day").format("YYYY-MM-DD"),
        date_to: today,
      };
    case "last_30_days":
      return {
        date_from: dayjs(today).subtract(29, "day").format("YYYY-MM-DD"),
        date_to: today,
      };
  }
}

export function rangeLengthDays(dateFrom: string, dateTo: string): number {
  const start = dayjs(dateFrom);
  const end = dayjs(dateTo);
  if (!start.isValid() || !end.isValid() || end.isBefore(start, "day")) {
    return 0;
  }
  return end.diff(start, "day") + 1;
}

/**
 * Default cashflow granularity:
 * - <= 31 days -> day
 * - 32..183 days (~6 months) -> week
 * - > 183 days -> month
 */
export function defaultGranularityForRange(
  dateFrom: string,
  dateTo: string,
): CashflowGranularity {
  const days = rangeLengthDays(dateFrom, dateTo);
  if (days <= 31) return "day";
  if (days <= 183) return "week";
  return "month";
}

export function formatCashflowBucketLabel(
  iso: string,
  granularity: CashflowGranularity,
): string {
  const parts = toJalaliDate(iso);
  if (!parts) return formatJalaliDate(iso);

  if (granularity === "month") {
    return formatJalaliMonthLabel(parts.year, parts.month);
  }

  // Both `day` and `week` (Saturday start date) display as Jalali day + month.
  return `${toPersianDigits(parts.day)} ${JALALI_MONTHS[parts.month - 1]}`;
}

export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return null;
  return ((current - previous) / Math.abs(previous)) * 100;
}

export function formatPercentValue(value: number): string {
  const rounded =
    Math.abs(value) >= 10
      ? Math.round(value)
      : Math.round(value * 10) / 10;
  return `${toPersianDigits(rounded)}٪`;
}

export interface ReportErrorDetails {
  isForbidden: boolean;
  message: string;
  fieldErrors: Array<{ field: string; message: string }>;
}

export function describeReportError(error: unknown): ReportErrorDetails {
  if (error instanceof AxiosError) {
    const status = error.response?.status;
    if (status === 403) {
      return {
        isForbidden: true,
        message: "شما اجازه دسترسی به این بخش را ندارید.",
        fieldErrors: [],
      };
    }

    if (status === 400) {
      const fields = extractFieldErrors(error);
      const fieldErrors = Object.entries(fields).map(([field, message]) => ({
        field,
        message,
      }));
      return {
        isForbidden: false,
        message: extractErrorMessage(error),
        fieldErrors,
      };
    }
  }

  return {
    isForbidden: false,
    message: extractErrorMessage(error),
    fieldErrors: [],
  };
}
