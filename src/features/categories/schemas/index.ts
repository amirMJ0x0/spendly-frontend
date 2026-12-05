import { z } from "zod";

export const CATEGORY_COLORS = [
  "#3b82f6",
  "#0ea5e9",
  "#10b981",
  "#84cc16",
  "#f59e0b",
  "#f97316",
  "#ef4444",
  "#ec4899",
  "#8b5cf6",
  "#64748b",
] as const;

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "نام دسته‌بندی الزامی است")
    .max(100, "نام دسته‌بندی نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد"),
  type: z.enum(["INCOME", "EXPENSE"]),
  color: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "رنگ باید یک کد HEX شش‌رقمی باشد"),
});

export type CategoryFormInput = z.infer<typeof categorySchema>;
