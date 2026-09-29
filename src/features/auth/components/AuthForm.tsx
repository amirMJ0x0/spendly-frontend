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
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useNavigate } from "@tanstack/react-router";
import { Mail, KeyRound } from "lucide-react";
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
      radius="md"
      p="lg"
      withBorder
      style={{ minWidth: 400, maxWidth: 520, width: "100%", margin: "0 auto" }}
    >
      <Title order={2} ta="center" mb="xs">
        {step === "email" ? "ورود به  Spendly" : "لطفا ایمیل خود را چک کنید"}
      </Title>
      <Text c="dimmed" size="sm" ta="center" mb="xl">
        {step === "email"
          ? "لطفا ایمیل خود را برای دریافت کد تایید وارد کنید"
          : `ما یک کد ۶ به  ${targetEmail} ارسال کردیم!`}
      </Text>

      {step === "email" ? (
        <div>
          <form onSubmit={emailForm.handleSubmit(handleSendOTP)}>
            <Stack>
              <TextInput
                placeholder="you@example.com"
                leftSection={<Mail size={16} />}
                {...emailForm.register("email")}
                error={emailForm.formState.errors.email?.message}
              />
              <Button
                type="submit"
                loading={requestOTPMutation.isPending}
                fullWidth
                variant="gradient"
              >
                ارسال کد تایید
              </Button>
            </Stack>
          </form>
          <div className="mt-2">
            <Button
              variant="transparent"
              onClick={handleGuestLogin}
              fullWidth
              className="!m-2"
            >
              ورود به عنوان مهمان
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={otpForm.handleSubmit(handleVerifyOTP)}>
          <Stack align="center">
            <PinInput
              length={6}
              oneTimeCode
              inputType="tel"
              inputMode="numeric"
              size="lg"
              onChange={(val) => otpForm.setValue("code", val)}
              error={!!otpForm.formState.errors.code}
              aria-label="One-time code"
            />
            {otpForm.formState.errors.code && (
              <Text c="red" size="xs">
                {otpForm.formState.errors.code.message}
              </Text>
            )}
            <Button
              type="submit"
              loading={verifyOTPMutation.isPending}
              fullWidth
              variant="gradient"
              mt="md"
              leftSection={<KeyRound size={16} />}
            >
              تایید کد و ورود
            </Button>
            <Button
              variant="subtle"
              color="gray"
              size="xs"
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
