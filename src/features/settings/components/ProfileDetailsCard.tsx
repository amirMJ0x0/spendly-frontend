import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Badge,
  Button,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { Mail, User } from "lucide-react";
import { extractErrorMessage } from "@/lib/errors";
import { applyFieldErrors } from "@/lib/form-errors";
import { formatJalaliLong } from "@/lib/jalali";
import { useUpdateProfile, type CurrentUser } from "@/features/auth";
import { profileSchema, type ProfileFormInput } from "../schemas";

interface ProfileDetailsCardProps {
  user: CurrentUser;
}

export function ProfileDetailsCard({ user }: ProfileDetailsCardProps) {
  const updateProfile = useUpdateProfile();

  const form = useForm<ProfileFormInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: { full_name: user.full_name ?? "" },
  });

  useEffect(() => {
    form.reset({ full_name: user.full_name ?? "" });
  }, [user.full_name, form]);

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await updateProfile.mutateAsync({ full_name: values.full_name });
      notifications.show({
        title: "موفق",
        message: "اطلاعات پروفایل ذخیره شد.",
        color: "green",
      });
    } catch (err) {
      const applied = applyFieldErrors(err, form.setError, ["full_name"]);

      notifications.show({
        title: "خطا",
        message: applied
          ? "لطفاً خطاهای فرم را بررسی کنید."
          : extractErrorMessage(err),
        color: "red",
      });
    }
  });

  return (
    <Paper p="lg" radius="xl" withBorder className="bg-white">
      <Group justify="space-between" align="flex-start" mb="lg">
        <div>
          <Title order={3} fz={16} fw={700} className="text-slate-900">
            اطلاعات حساب
          </Title>
          <Text size="xs" c="dimmed" mt={4}>
            نام نمایشی خود را ویرایش کنید. ایمیل حساب قابل تغییر نیست.
          </Text>
        </div>
        {user.is_guest && (
          <Badge variant="light" color="orange">
            حساب مهمان
          </Badge>
        )}
      </Group>

      <form onSubmit={onSubmit} noValidate>
        <Stack gap="md">
          <TextInput
            label="نام نمایشی"
            placeholder="مثلاً آرمین محمدی"
            withAsterisk
            leftSection={<User size={16} />}
            {...form.register("full_name")}
            error={form.formState.errors.full_name?.message}
          />

          <TextInput
            label="ایمیل"
            leftSection={<Mail size={16} />}
            value={user.email ?? ""}
            placeholder={user.is_guest ? "حساب مهمان ایمیل ندارد" : undefined}
            disabled
          />

          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            <div>
              <Text size="xs" c="dimmed">
                شناسه کاربر
              </Text>
              <Text
                size="sm"
                fw={600}
                className="text-slate-800"
                dir="ltr"
                ta="right"
              >
                {user.id}
              </Text>
            </div>
            <div>
              <Text size="xs" c="dimmed">
                تاریخ عضویت
              </Text>
              <Text size="sm" fw={600} className="text-slate-800">
                {formatJalaliLong(user.created_at)}
              </Text>
            </div>
          </SimpleGrid>

          <Group justify="flex-end" mt="xs">
            <Button
              type="submit"
              loading={updateProfile.isPending}
              disabled={!form.formState.isDirty}
            >
              ذخیره تغییرات
            </Button>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
}
