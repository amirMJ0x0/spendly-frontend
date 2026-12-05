import dayjs from "dayjs";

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
  return `${sign}${absFormatted}${suffix}`;
}

/**
 * فرمت کردن تاریخ برای نمایش به کاربر
 */
export function formatDate(
  date: string | Date | null | undefined,
  template = "YYYY/MM/DD",
): string {
  if (!date) return "—";
  const parsed = dayjs(date);
  return parsed.isValid() ? parsed.format(template) : "—";
}

/**
 * تبدیل تاریخ یا بازه به فرمت YYYY-MM-DD مورد انتظار API
 */
export function toApiDate(date: string | Date | dayjs.Dayjs): string {
  return dayjs(date).format("YYYY-MM-DD");
}

/**
 * بازه پیش‌فرض ۳۰ روز گذشته تا امروز به فرمت YYYY-MM-DD
 */
export function getDefaultDateRange(daysBack = 30): {
  date_from: string;
  date_to: string;
} {
  const today = dayjs();
  return {
    date_from: today.subtract(daysBack, "day").format("YYYY-MM-DD"),
    date_to: today.format("YYYY-MM-DD"),
  };
}
