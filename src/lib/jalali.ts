import type { Dayjs } from "dayjs";
import dayjs from "./dayjs";

/**
 * Jalali (Persian) calendar helpers.
 *
 * The API always speaks Gregorian ISO days ("YYYY-MM-DD"). Everything Persian
 * happens at the display/selection edge, and conversions live here so no
 * component re-implements them (that is what produced dates centuries off).
 */

export const JALALI_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
] as const;

/** Saturday-first weekday labels (Iranian week starts on Saturday). */
export const JALALI_WEEKDAYS = ["ش", "ی", "د", "س", "چ", "پ", "ج"] as const;

const JALALI_WEEKDAY_NAMES = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
] as const;

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const PERSIAN_OR_ARABIC_DIGITS = /[۰-۹٠-٩]/g;

/** Convert Latin digits in a string to Persian digits. */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

/** Convert Persian (۰-۹) and Arabic-Indic (٠-٩) digits and separators to ASCII. */
export function toEnglishDigits(value: string): string {
  return value
    .replace(PERSIAN_OR_ARABIC_DIGITS, (ch) => {
      const code = ch.charCodeAt(0);
      return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
    })
    .replace(/٬/g, ",")
    .replace(/٫/g, ".");
}

const pad = (value: number) => String(value).padStart(2, "0");

export interface JalaliDate {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

/** One selectable day of a month grid, carrying the Gregorian day the API wants. */
export interface JalaliGridCell {
  date: string;
  day: number;
}

function jalaliPartsOf(parsed: Dayjs): JalaliDate {
  const jalali = parsed.calendar("jalali");
  return {
    year: jalali.year(),
    month: jalali.month() + 1,
    day: jalali.date(),
  };
}

/** Parse a Gregorian ISO day ("YYYY-MM-DD") into Jalali parts. */
export function toJalaliDate(iso: string): JalaliDate | null {
  const parsed = dayjs(iso);
  return parsed.isValid() ? jalaliPartsOf(parsed) : null;
}

/** Build a Gregorian ISO day from Jalali parts. */
export function fromJalaliDate({ year, month, day }: JalaliDate): string {
  return dayjs(`${year}/${pad(month)}/${pad(day)}`, { jalali: true }).format(
    "YYYY-MM-DD",
  );
}

/** Number of days in a Jalali month (Esfand is 29 or 30). */
export function jalaliMonthLength(year: number, month: number): number {
  const start = dayjs(`${year}/${pad(month)}/01`, { jalali: true });
  const next =
    month === 12
      ? dayjs(`${year + 1}/01/01`, { jalali: true })
      : dayjs(`${year}/${pad(month + 1)}/01`, { jalali: true });

  return next.diff(start, "day");
}

/** Weekday index of the 1st of a Jalali month, 0 = Saturday. */
export function jalaliFirstWeekdayIndex(year: number, month: number): number {
  const start = dayjs(`${year}/${pad(month)}/01`, { jalali: true });
  // dayjs: 0 = Sunday … 6 = Saturday; shift so Saturday is 0.
  return (start.day() + 1) % 7;
}

/** Six weeks, so switching months never changes the calendar height. */
const GRID_CELLS = 42;

/**
 * Grid of days for a Jalali month; `null` marks leading or trailing padding
 * cells. Days are returned already decomposed, so the grid does not have to
 * convert every cell back just to print its number.
 */
export function buildJalaliMonthGrid(
  year: number,
  month: number,
): (JalaliGridCell | null)[] {
  const offset = jalaliFirstWeekdayIndex(year, month);
  const length = jalaliMonthLength(year, month);

  const cells: (JalaliGridCell | null)[] = Array.from(
    { length: offset },
    () => null,
  );
  for (let day = 1; day <= length; day += 1) {
    cells.push({ date: fromJalaliDate({ year, month, day }), day });
  }
  while (cells.length < GRID_CELLS) cells.push(null);

  return cells;
}

/** Today as a Gregorian ISO day, in the user's local time zone. */
export function todayIso(): string {
  return dayjs().format("YYYY-MM-DD");
}

/** "۱۴۰۵/۰۹/۱۴" — the compact form used in tables and filter chips. */
export function formatJalaliDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const parts = toJalaliDate(iso);
  if (!parts) return "—";

  return toPersianDigits(
    `${parts.year}/${pad(parts.month)}/${pad(parts.day)}`,
  );
}

/** "شنبه ۱۴ آذر ۱۴۰۵" — the long form used in the transactions table. */
export function formatJalaliLong(iso: string | null | undefined): string {
  if (!iso) return "—";
  const parsed = dayjs(iso);
  if (!parsed.isValid()) return "—";

  const parts = jalaliPartsOf(parsed);
  const weekday = JALALI_WEEKDAY_NAMES[(parsed.day() + 1) % 7];
  return `${weekday} ${toPersianDigits(parts.day)} ${
    JALALI_MONTHS[parts.month - 1]
  } ${toPersianDigits(parts.year)}`;
}

/** "آذر ۱۴۰۵" — calendar header label. */
export function formatJalaliMonthLabel(year: number, month: number): string {
  return `${JALALI_MONTHS[month - 1]} ${toPersianDigits(year)}`;
}

export interface JalaliMonth {
  year: number;
  month: number; // 1-12
}

/** The Jalali month that contains `base` (defaults to today). */
export function currentJalaliMonth(base: string = todayIso()): JalaliMonth {
  const parts = toJalaliDate(base);
  return parts ? { year: parts.year, month: parts.month } : { year: 1400, month: 1 };
}

/** Step a month forward or backward, rolling the year over. */
export function shiftJalaliMonth(
  { year, month }: JalaliMonth,
  delta: number,
): JalaliMonth {
  const total = year * 12 + (month - 1) + delta;
  return { year: Math.floor(total / 12), month: (total % 12) + 1 };
}

/** Gregorian first and last day of a Jalali month, as the API expects them. */
export function jalaliMonthRange({ year, month }: JalaliMonth): {
  date_from: string;
  date_to: string;
} {
  return {
    date_from: fromJalaliDate({ year, month, day: 1 }),
    date_to: fromJalaliDate({
      year,
      month,
      day: jalaliMonthLength(year, month),
    }),
  };
}

/** Friday is the weekly holiday in Iran. */
export function isJalaliWeekend(iso: string): boolean {
  return dayjs(iso).day() === 5;
}
