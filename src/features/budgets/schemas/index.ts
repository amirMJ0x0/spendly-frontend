import { z } from "zod";

export const budgetSchema = z.object({
  category: z.number().int("دسته‌بندی نامعتبر است").positive().nullable(),
  amount: z
    .number({ error: "مبلغ بودجه الزامی است" })
    .int("مبلغ باید عدد صحیح (تومان) باشد")
    .positive("مبلغ بودجه باید بزرگ‌تر از صفر باشد")
    .max(Number.MAX_SAFE_INTEGER, "مبلغ بیش از حد بزرگ است"),
  month: z
    .string()
    .regex(/^\d{4}-\d{2}-01$/, "ماه بودجه نامعتبر است"),
});

export type BudgetFormInput = z.infer<typeof budgetSchema>;
