import { z } from "zod";

export const transactionSchema = z.object({
  type: z.enum(["INCOME", "EXPENSE"]),
  amount: z
    .number({ error: "مبلغ را وارد کنید" })
    .int("مبلغ باید عدد صحیح (تومان) باشد")
    .positive("مبلغ باید بزرگ‌تر از صفر باشد")
    .max(Number.MAX_SAFE_INTEGER, "مبلغ بیش از حد بزرگ است"),
  title: z
    .string()
    .trim()
    .min(1, "عنوان تراکنش الزامی است")
    .max(100, "عنوان تراکنش نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد"),
  category: z
    .number({ error: "دسته‌بندی را انتخاب کنید" })
    .int("دسته‌بندی نامعتبر است"),
  account: z.number({ error: "حساب را انتخاب کنید" }).int("حساب نامعتبر است"),
  transaction_date: z
    .string()
    .min(1, "تاریخ تراکنش را انتخاب کنید")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "تاریخ تراکنش نامعتبر است"),
  description: z.string().trim().optional(),
});

export type TransactionFormInput = z.infer<typeof transactionSchema>;
