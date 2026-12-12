import dayjs from "@/lib/dayjs";
import {
  JALALI_MONTHS,
  currentJalaliMonth,
  formatJalaliMonthLabel,
  fromJalaliDate,
  shiftJalaliMonth,
  toJalaliDate,
  toPersianDigits,
  type JalaliMonth,
} from "@/lib/jalali";

export interface BudgetsSearch {
  month?: string;
}

const ISO_MONTH_RE = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/;
const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Validate a `YYYY-MM` or `YYYY-MM-DD` string and normalize it to Gregorian `YYYY-MM-01`,
 * matching backend `BudgetSerializer.validate_month` / `BudgetProgressQuerySerializer`.
 */
export function normalizeBudgetMonth(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const match = ISO_MONTH_RE.exec(raw.trim());
  if (!match) return undefined;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = match[3] ? Number(match[3]) : 1;

  if (year < 1970 || year > 2100 || month < 1 || month > 12) return undefined;

  const maxDay = new Date(year, month, 0).getDate();
  if (day < 1 || day > maxDay) return undefined;

  return `${String(year).padStart(4, "0")}-${pad(month)}-01`;
}

export function validateBudgetsSearch(
  search: Record<string, unknown>,
): BudgetsSearch {
  const month = normalizeBudgetMonth(search.month);
  return month ? { month } : {};
}

/**
 * Map a Jalali month `{ year, month }` to its backend Gregorian `YYYY-MM-01` bucket.
 * Sampling day 15 of the Jalali month aligns with the Gregorian month whose 1st falls
 * inside that Jalali month (days 9–12), matching the Dashboard's `toJalaliDate(month)`
 * and backend `date_to.replace(day=1)` without being one month behind.
 */
export function jalaliMonthToApiMonth({ year, month }: JalaliMonth): string {
  const gregorianMidJalali = fromJalaliDate({ year, month, day: 15 });
  return dayjs(gregorianMidJalali).startOf("month").format("YYYY-MM-DD");
}

/**
 * Recover the Jalali month `{ year, month }` for a backend Gregorian `YYYY-MM-01` bucket,
 * matching `BudgetProgressCard`'s `toJalaliDate(iso)` mapping.
 */
export function apiMonthToJalaliMonth(iso: string): JalaliMonth {
  const normalized = normalizeBudgetMonth(iso);
  if (!normalized) return currentJalaliMonth();

  const parts = toJalaliDate(normalized);
  return parts ? { year: parts.year, month: parts.month } : currentJalaliMonth();
}

export function currentBudgetApiMonth(): string {
  return jalaliMonthToApiMonth(currentJalaliMonth());
}

export function shiftBudgetApiMonth(apiMonth: string, delta: number): string {
  const nextJalali = shiftJalaliMonth(apiMonthToJalaliMonth(apiMonth), delta);
  return jalaliMonthToApiMonth(nextJalali);
}

/** Format a backend `YYYY-MM-01` budget bucket as its Persian Jalali label (e.g. «آذر ۱۴۰۵»). */
export function formatBudgetJalaliMonthLabel(apiMonth: string): string {
  const { year, month } = apiMonthToJalaliMonth(apiMonth);
  return formatJalaliMonthLabel(year, month);
}

export const JALALI_MONTH_OPTIONS = JALALI_MONTHS.map((label, idx) => ({
  value: String(idx + 1),
  label,
}));

export function buildJalaliYearOptions(selectedYear: number) {
  const currentYear = currentJalaliMonth().year;
  const minYear = Math.min(currentYear - 2, selectedYear);
  const maxYear = Math.max(currentYear + 3, selectedYear);

  const options: Array<{ value: string; label: string }> = [];
  for (let year = minYear; year <= maxYear; year += 1) {
    options.push({
      value: String(year),
      label: toPersianDigits(year),
    });
  }
  return options;
}
