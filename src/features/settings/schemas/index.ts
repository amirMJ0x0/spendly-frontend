import { z } from "zod";

export const profileSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(1, "نام نمی‌تواند خالی باشد")
    .max(100, "نام نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد"),
});

export type ProfileFormInput = z.infer<typeof profileSchema>;
