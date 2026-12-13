import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  TextInput,
  Button,
  Paper,
  Title,
  Text,
  PinInput,
  Stack,
  Divider,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useNavigate } from "@tanstack/react-router";
import { Mail, KeyRound, Wallet, ArrowRight } from "lucide-react";
import {
  requestOTPSchema,
  verifyOTPSchema,
  type RequestOTPInput,
  type VerifyOTPInput,
} from "../schemas";
import { useRequestOTP, useVerifyOTP, useGuestLogin } from "../api/hooks";
import { useRegistrationStore } from "../store/registration.store";
import { extractErrorMessage, extractFieldErrors } from "@/lib/errors";

export function AuthForm() {
  const [step, setStep] = useState<"email" | "code">("email");
  const [targetEmail, setTargetEmail] = useState("");
  const navigate = useNavigate();
  const setTicket = useRegistrationStore((s) => s.setTicket);

  const guestLoginMutation = useGuestLogin();
  const requestOTPMutation = useRequestOTP();
  const verifyOTPMutation = useVerifyOTP();

  const emailForm = useForm<RequestOTPInput>({
    resolver: zodResolver(requestOTPSchema),
    defaultValues: { email: "" },
  });

  const otpForm = useForm<VerifyOTPInput>({
    resolver: zodResolver(verifyOTPSchema),
    defaultValues: { email: "", code: "" },
  });

  const handleGuestLogin = () => {
    guestLoginMutation.mutate(null, {
      onSuccess: (response) => {
        notifications.show({
          title: "موفق",
          message: response.message,
          color: "green",
        });
        navigate({ to: "/dashboard" });
        return;
      },
      onError: (err) => {
        const fieldErrors = extractFieldErrors(err);
        if (fieldErrors.email) {
          emailForm.setError("email", { message: fieldErrors.email });
        }
        notifications.show({
          title: "خطا",
          message: extractErrorMessage(err),
          color: "red",
        });
      },
    });
  };

  const handleSendOTP = (data: RequestOTPInput) => {
    requestOTPMutation.mutate(data, {
      onSuccess: (response) => {
        setTargetEmail(data.email);
        otpForm.setValue("email", data.email);
        setStep("code");
        notifications.show({
          title: "موفق",
          message: response.message,
          color: "green",
        });
      },
      onError: (err) => {
        const fieldErrors = extractFieldErrors(err);
        if (fieldErrors.email) {
          emailForm.setError("email", { message: fieldErrors.email });
        }
        notifications.show({
          title: "خطا",
          message: extractErrorMessage(err),
          color: "red",
        });
      },
    });
  };

  const handleVerifyOTP = (data: VerifyOTPInput) => {
    verifyOTPMutation.mutate(data, {
      onSuccess: (response) => {
        if (response.is_new_user) {
          // New user: store ticket and go to registration completion
          setTicket(response.registration_ticket, data.email);
          notifications.show({
            title: "ایمیل تایید شد",
            message: response.message,
            color: "blue",
          });
          navigate({ to: "/auth/complete-registration" });
          return;
        }

        // Existing user: logged in
        notifications.show({
          title: "خوش برگشتی",
          message: response.message,
          color: "green",
        });
        navigate({ to: "/dashboard" });
      },
      onError: (err) => {
        notifications.show({
          title: "خطا",
          message: extractErrorMessage(err),
          color: "red",
        });
      },
    });
  };

  return (
    <Paper
      radius="xl"
      p={{ base: "lg", sm: "xl" }}
      withBorder
      className="w-full max-w-[440px] mx-auto border-slate-200/80 bg-white shadow-sm"
    >
      <Stack gap="xs" align="center" mb="lg">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
          <Wallet size={24} />
        </div>
        <Title order={2} ta="center" className="text-xl sm:text-2xl font-bold text-slate-900">
          {step === "email" ? "ورود به Spendly" : "تایید ایمیل"}
        </Title>
        <Text c="dimmed" size="sm" ta="center" className="max-w-[320px] leading-relaxed">
          {step === "email"
            ? "برای ورود یا ساخت حساب، ایمیل خود را وارد کنید"
            : `کد تایید ۶ رقمی به ${targetEmail} ارسال شد`}
        </Text>
      </Stack>

      {step === "email" ? (
        <Stack gap="md">
          <form onSubmit={emailForm.handleSubmit(handleSendOTP)}>
            <Stack gap="md">
              <TextInput
                type="email"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                size="md"
                radius="md"
                placeholder="you@example.com"
                leftSection={<Mail size={16} />}
                {...emailForm.register("email")}
                error={emailForm.formState.errors.email?.message}
              />
              <Button
                type="submit"
                loading={requestOTPMutation.isPending}
                fullWidth
                size="md"
                radius="md"
                variant="gradient"
                gradient={{ from: "blue.6", to: "indigo.6", deg: 135 }}
              >
                ارسال کد تایید
              </Button>
            </Stack>
          </form>

          <Divider label="یا" labelPosition="center" color="gray.3" />

          <Button
            variant="light"
            color="gray"
            size="md"
            radius="md"
            onClick={handleGuestLogin}
            loading={guestLoginMutation.isPending}
            fullWidth
          >
            ورود به عنوان مهمان
          </Button>
        </Stack>
      ) : (
        <form onSubmit={otpForm.handleSubmit(handleVerifyOTP)}>
          <Stack align="center" gap="md">
            <div dir="ltr" className="w-full flex justify-center">
              <PinInput
                length={6}
                oneTimeCode
                inputType="tel"
                inputMode="numeric"
                size="md"
                radius="md"
                autoFocus
                onChange={(val) => otpForm.setValue("code", val)}
                error={!!otpForm.formState.errors.code}
                aria-label="One-time code"
              />
            </div>
            {otpForm.formState.errors.code && (
              <Text c="red" size="xs" ta="center">
                {otpForm.formState.errors.code.message}
              </Text>
            )}
            <Button
              type="submit"
              loading={verifyOTPMutation.isPending}
              fullWidth
              size="md"
              radius="md"
              variant="gradient"
              gradient={{ from: "blue.6", to: "indigo.6", deg: 135 }}
              mt="xs"
              leftSection={<KeyRound size={16} />}
            >
              تایید کد و ورود
            </Button>
            <Button
              variant="subtle"
              color="gray"
              size="sm"
              radius="md"
              rightSection={<ArrowRight size={14} />}
              onClick={() => {
                setStep("email");
                otpForm.reset();
              }}
            >
              تغییر ایمیل
            </Button>
          </Stack>
        </form>
      )}
    </Paper>
  );
}
