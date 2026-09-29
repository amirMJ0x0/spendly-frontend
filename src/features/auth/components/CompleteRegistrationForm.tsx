import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  TextInput,
  Button,
  Paper,
  Title,
  Text,
  Stack,
  Avatar,
  Box,
  Tooltip,
  rem,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useNavigate } from "@tanstack/react-router";
import { User, Pencil } from "lucide-react";
import {
  completeRegistrationSchema,
  type CompleteRegistrationInput,
} from "../schemas";
import { useCompleteRegistration } from "../api/hooks";
import { useRegistrationStore } from "../store/registration.store";
import { extractErrorMessage, extractFieldErrors } from "@/lib/errors";

export function CompleteRegistrationForm() {
  const navigate = useNavigate();
  const completeMutation = useCompleteRegistration();
  const { ticket, clear } = useRegistrationStore();
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<CompleteRegistrationInput>({
    resolver: zodResolver(completeRegistrationSchema),
    defaultValues: { full_name: "", profile_picture: null },
  });

  const handleSubmit = (data: CompleteRegistrationInput) => {
    if (!ticket) return;

    completeMutation.mutate(
      {
        registration_ticket: ticket,
        full_name: data.full_name,
        profile_picture: data.profile_picture,
      },
      {
        onSuccess: (response) => {
          clear();
          notifications.show({
            title: "خوش آمدید",
            message: response.message,
            color: "green",
          });
          navigate({ to: "/dashboard" });
        },
        onError: (err) => {
          const fieldErrors = extractFieldErrors(err);
          if (fieldErrors.full_name) {
            form.setError("full_name", { message: fieldErrors.full_name });
          }
          notifications.show({
            title: "خطا",
            message: extractErrorMessage(err),
            color: "red",
          });
        },
      },
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;

    // Reset the input so selecting the same file again still triggers onChange
    e.target.value = "";

    // Validate against the same rules as Zod
    if (file.size > 2 * 1024 * 1024) {
      notifications.show({
        title: "خطا",
        message: "حجم تصویر باید کمتر از ۲ مگابایت باشد.",
        color: "red",
      });
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      notifications.show({
        title: "خطا",
        message: "فرمت تصویر باید JPG، PNG یا WebP باشد.",
        color: "red",
      });
      return;
    }

    form.setValue("profile_picture", file, { shouldValidate: true });
    form.clearErrors("profile_picture");

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const openFilePicker = () => fileInputRef.current?.click();

  return (
    <Paper
      radius="md"
      p="xl"
      withBorder
      style={{ maxWidth: 420, width: "100%", margin: "0 auto" }}
    >
      <Title order={2} ta="center" mb="xs">
        تکمیل پروفایل
      </Title>
      <Text c="dimmed" size="sm" ta="center" mb="xl">
        چند قدم کوچیک تا شروع کار با اسپندلی
      </Text>

      <form onSubmit={form.handleSubmit(handleSubmit)}>
        <Stack>
          <Stack align="center" gap="xs">
            <Box
              onClick={openFilePicker}
              style={{
                position: "relative",
                cursor: "pointer",
                width: rem(96),
                height: rem(96),
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openFilePicker();
                }
              }}
              aria-label="انتخاب تصویر پروفایل"
            >
              <Avatar
                src={preview}
                size={96}
                radius="xl"
                style={{ width: "100%", height: "100%" }}
              >
                <User size={44} />
              </Avatar>

              <Tooltip label="تغییر تصویر" position="bottom" withArrow>
                <Box
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    width: rem(28),
                    height: rem(28),
                    borderRadius: "50%",
                    backgroundColor: "var(--mantine-color-blue-6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px solid var(--mantine-color-body)",
                  }}
                >
                  <Pencil size={14} color="white" />
                </Box>
              </Tooltip>
            </Box>

            <Text size="xs" c="dimmed">
              برای تغییر تصویر کلیک کنید
            </Text>

            {form.formState.errors.profile_picture && (
              <Text size="xs" c="red">
                {form.formState.errors.profile_picture.message}
              </Text>
            )}
          </Stack>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />

          <TextInput
            placeholder="نام و نام خانوادگی"
            leftSection={<User size={16} />}
            {...form.register("full_name")}
            error={form.formState.errors.full_name?.message}
          />

          <Button
            type="submit"
            variant="gradient"
            loading={completeMutation.isPending}
            fullWidth
            mt="xs"
          >
            تکمیل ثبت‌نام
          </Button>
        </Stack>
      </form>
    </Paper>
  );
}
