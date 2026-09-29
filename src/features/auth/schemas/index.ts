import { z } from "zod";

// OTP Request
export const requestOTPSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1,"ایمیل الزامی است")
    .pipe(z.email("فرمت ایمیل نامعتبر است")),
});
export type RequestOTPInput = z.infer<typeof requestOTPSchema>;

// OTP Verify
export const verifyOTPSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1,"ایمیل الزامی است")
    .pipe(z.email("فرمت ایمیل نامعتبر است")),
  code: z
    .string()
    .length(6, "کد تایید باید ۶ رقم باشد")
    .regex(/^\d+$/, "کد تایید فقط باید شامل اعداد باشد"),
});
export type VerifyOTPInput = z.infer<typeof verifyOTPSchema>;

// Compelete Registeration
export const completeRegistrationSchema = z.object({
  full_name: z
    .string()
    .min(3, "نام باید حداقل شامل ۳ کاراکتر باشد")
    .max(50, "نام نمتواند بیشتر از ۵۰ کاراکتر باشد"),
  profile_picture: z
    .instanceof(File)
    .optional()
    .nullable()
    .refine(
      (file) => !file || file.size <= 2 * 1024 * 1024,
      "سایز عکس باید کمتر از ۲مگ باشد",
    )
    .refine(
      (file) =>
        !file ||
        ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      "فرمت عکس باید JPG, PNG, یا WebP باشد",
    ),
});

export type CompleteRegistrationInput = z.infer<
  typeof completeRegistrationSchema
>;
