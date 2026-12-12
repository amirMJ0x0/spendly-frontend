import dayjs from "./dayjs";
import { toPersianDigits } from "./jalali";

/**
 * فرمت کردن مبلغ عددی با جداکننده هزارگان به سبک فارسی
 */
export function formatCurrency(
  amount: number | null | undefined,
  options?: { suffix?: string; showSign?: boolean },
): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return "۰";
  }

  const absFormatted = new Intl.NumberFormat("fa-IR").format(Math.abs(amount));
  let sign = "";

  if (amount < 0) {
    sign = "-";
  } else if (options?.showSign && amount > 0) {
    sign = "+";
  }

  const suffix = options?.suffix ? ` ${options.suffix}` : "";
  return `${absFormatted}${suffix}${sign}`;
}

/**
 * مبلغ کوتاه‌شده برای محور نمودارها (مثلاً ۱۲ میلیون)
 */
export function formatCompactNumber(value: number): string {
  if (Number.isNaN(value)) return "۰";

  return new Intl.NumberFormat("fa-IR", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

/**
 * فرمت کردن درصد با ارقام فارسی
 */
export function formatPercentValue(value: number): string {
  const rounded =
    Math.abs(value) >= 10
      ? Math.round(value)
      : Math.round(value * 10) / 10;
  return `${toPersianDigits(rounded)}٪`;
}

/**
 * تبدیل تاریخ یا بازه به فرمت YYYY-MM-DD مورد انتظار API
 */
export function toApiDate(date: string | Date | dayjs.Dayjs): string {
  return dayjs(date).format("YYYY-MM-DD");
}
