import { z } from "zod";

export const accountSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "نام حساب الزامی است")
    .max(100, "نام حساب نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد"),
  initial_balance: z
    .number()
    .int("مبلغ باید عدد صحیح (تومان) باشد")
    .min(-Number.MAX_SAFE_INTEGER, "مبلغ بیش از حد بزرگ است")
    .max(Number.MAX_SAFE_INTEGER, "مبلغ بیش از حد بزرگ است")
    .optional(),
  is_default: z.boolean(),
});

export type AccountFormInput = z.infer<typeof accountSchema>;
