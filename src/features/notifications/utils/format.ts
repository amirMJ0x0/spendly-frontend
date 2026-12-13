import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/fa";
import type { LucideIcon } from "lucide-react";
import {
  BellRing,
  ChartColumn,
  CircleAlert,
  TriangleAlert,
} from "lucide-react";
import dayjs from "@/lib/dayjs";
import { toPersianDigits } from "@/lib/jalali";
import type { NotificationType } from "../types";

dayjs.extend(relativeTime);

export interface NotificationTypeStyle {
  label: string;
  color: string;
  icon: LucideIcon;
  /** Tailwind classes for the card accent. */
  accentClass: string;
}

export const NOTIFICATION_STYLE: Record<
  NotificationType,
  NotificationTypeStyle
> = {
  BUDGET_WARNING: {
    label: "هشدار بودجه",
    color: "yellow",
    icon: TriangleAlert,
    accentClass: "border-amber-200 bg-amber-50/60",
  },
  BUDGET_EXCEEDED: {
    label: "تجاوز از بودجه",
    color: "red",
    icon: CircleAlert,
    accentClass: "border-rose-200 bg-rose-50/60",
  },
  MONTHLY_REPORT: {
    label: "گزارش ماهانه",
    color: "blue",
    icon: ChartColumn,
    accentClass: "border-blue-200 bg-blue-50/60",
  },
  REMINDER: {
    label: "یادآوری",
    color: "violet",
    icon: BellRing,
    accentClass: "border-violet-200 bg-violet-50/60",
  },
};

export function notificationStyle(type: NotificationType): NotificationTypeStyle {
  return NOTIFICATION_STYLE[type] ?? NOTIFICATION_STYLE.REMINDER;
}

/** "۵ دقیقه پیش" */
export function formatNotificationRelativeTime(iso: string): string {
  const parsed = dayjs(iso);
  if (!parsed.isValid()) return "—";
  return parsed.locale("fa").fromNow();
}

/** "۱۴۰۵/۰۹/۲۲ - ۱۴:۳۰" — used as the exact-time tooltip. */
export function formatNotificationDateTime(iso: string): string {
  const parsed = dayjs(iso);
  if (!parsed.isValid()) return "—";
  return toPersianDigits(parsed.calendar("jalali").format("YYYY/MM/DD - HH:mm"));
}
