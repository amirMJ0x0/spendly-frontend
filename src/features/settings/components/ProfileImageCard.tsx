import { useRef, useState, type ChangeEvent } from "react";
import { Avatar, Button, Group, Paper, Stack, Text, Title } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { Trash2, Upload } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { extractErrorMessage } from "@/lib/errors";
import {
  useRemoveProfileImage,
  useUpdateProfileImage,
  type CurrentUser,
} from "@/features/auth";

const MAX_SIZE = 2 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

interface ProfileImageCardProps {
  user: CurrentUser;
}

export function ProfileImageCard({ user }: ProfileImageCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmOpened, setConfirmOpened] = useState(false);

  const updateProfileImage = useUpdateProfileImage();
  const removeProfileImage = useRemoveProfileImage();

  const fallback = (user.full_name || user.email || "ک").slice(0, 1);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    // Reset so choosing the same file again still fires onChange.
    event.target.value = "";
    if (!file) return;

    if (file.size > MAX_SIZE) {
      notifications.show({
        title: "خطا",
        message: "حجم تصویر باید کمتر از ۲ مگابایت باشد.",
        color: "red",
      });
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      notifications.show({
        title: "خطا",
        message: "فرمت تصویر باید JPG، PNG یا WebP باشد.",
        color: "red",
      });
      return;
    }

    try {
      await updateProfileImage.mutateAsync(file);
      notifications.show({
        title: "موفق",
        message: "تصویر پروفایل به‌روزرسانی شد.",
        color: "green",
      });
    } catch (err) {
      notifications.show({
        title: "خطا",
        message: extractErrorMessage(err),
        color: "red",
      });
    }
  };

  const handleRemove = async () => {
    await removeProfileImage.mutateAsync();
    notifications.show({
      title: "موفق",
      message: "تصویر پروفایل حذف شد.",
      color: "green",
    });
  };

  return (
    <Paper p="lg" radius="xl" withBorder className="bg-white">
      <Title order={3} fz={16} fw={700} className="text-slate-900">
        تصویر پروفایل
      </Title>
      <Text size="xs" c="dimmed" mt={4}>
        حداکثر ۲ مگابایت — JPG، PNG یا WebP
      </Text>

      <Stack align="center" gap="sm" mt="lg">
        <Avatar
          src={user.profile_picture}
          alt={user.full_name ?? "تصویر پروفایل"}
          size={112}
          radius="xl"
          color="blue"
        >
          {fallback}
        </Avatar>

        <Group gap="xs">
          <Button
            size="xs"
            variant="light"
            leftSection={<Upload size={14} />}
            loading={updateProfileImage.isPending}
            onClick={() => fileInputRef.current?.click()}
          >
            انتخاب تصویر
          </Button>
          {user.profile_picture && (
            <Button
              size="xs"
              variant="subtle"
              color="red"
              leftSection={<Trash2 size={14} />}
              loading={removeProfileImage.isPending}
              onClick={() => setConfirmOpened(true)}
            >
              حذف
            </Button>
          )}
        </Group>

        <Text size="xs" c="dimmed" ta="center">
          تصویر در هدر و منوی کاربر نمایش داده می‌شود.
        </Text>
      </Stack>

      <input
        ref={fileInputRef}
        type="file"
        accept={ALLOWED_TYPES.join(",")}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      <ConfirmDialog
        opened={confirmOpened}
        onClose={() => setConfirmOpened(false)}
        title="حذف تصویر پروفایل"
        description="تصویر فعلی حذف می‌شود و تصویر پیش‌فرض نمایش داده خواهد شد."
        confirmLabel="حذف تصویر"
        onConfirm={handleRemove}
      />
    </Paper>
  );
}
