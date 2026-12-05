import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  ColorInput,
  Group,
  Modal,
  SegmentedControl,
  Stack,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { extractErrorMessage } from "@/lib/errors";
import { applyFieldErrors } from "@/lib/form-errors";
import {
  CATEGORY_COLORS,
  categorySchema,
  type CategoryFormInput,
} from "../schemas";
import { useCreateCategory, useUpdateCategory } from "../api/hooks";
import type { Category } from "../types";

interface CategoryFormModalProps {
  opened: boolean;
  onClose: () => void;
  category?: Category | null;
}

const TYPE_OPTIONS = [
  { label: "هزینه", value: "EXPENSE" },
  { label: "درآمد", value: "INCOME" },
];

export function CategoryFormModal({
  opened,
  onClose,
  category,
}: CategoryFormModalProps) {
  const isEdit = Boolean(category);
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();

  const form = useForm<CategoryFormInput>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: "", type: "EXPENSE", color: CATEGORY_COLORS[0] },
  });

  useEffect(() => {
    if (!opened) return;

    form.reset({
      name: category?.name ?? "",
      type: category?.type ?? "EXPENSE",
      color: category?.color || CATEGORY_COLORS[0],
    });
  }, [opened, category, form]);

  const isPending = createCategory.isPending || updateCategory.isPending;

  const onSubmit = form.handleSubmit(async (values) => {
    const name = values.name.trim();

    try {
      if (category) {
        // نوع دسته‌بندی پس از ایجاد قابل تغییر نیست
        await updateCategory.mutateAsync({
          id: category.id,
          payload: { name, color: values.color },
        });
      } else {
        await createCategory.mutateAsync({
          name,
          type: values.type,
          color: values.color,
        });
      }

      notifications.show({
        title: "موفق",
        message: isEdit ? "دسته‌بندی ویرایش شد." : "دسته‌بندی ایجاد شد.",
        color: "green",
      });
      onClose();
    } catch (err) {
      const applied = applyFieldErrors(err, form.setError, [
        "name",
        "type",
        "color",
      ] as const);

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
    <Modal
      opened={opened}
      onClose={onClose}
      title={isEdit ? "ویرایش دسته‌بندی" : "دسته‌بندی جدید"}
      centered
      radius="lg"
      size="md"
    >
      <form onSubmit={onSubmit} noValidate>
        <Stack gap="md">
          <TextInput
            label="نام دسته‌بندی"
            placeholder="مثلاً خرید روزانه"
            withAsterisk
            {...form.register("name")}
            error={form.formState.errors.name?.message}
          />

          <Controller
            control={form.control}
            name="type"
            render={({ field }) => (
              <div>
                <SegmentedControl
                  fullWidth
                  data={TYPE_OPTIONS}
                  value={field.value}
                  onChange={(value) =>
                    field.onChange(value as CategoryFormInput["type"])
                  }
                  disabled={isEdit}
                />
                {isEdit && (
                  <div className="mt-1 text-xs text-slate-500">
                    نوع دسته‌بندی پس از ایجاد قابل تغییر نیست.
                  </div>
                )}
                {form.formState.errors.type && (
                  <div className="mt-1 text-xs text-red-600">
                    {form.formState.errors.type.message}
                  </div>
                )}
              </div>
            )}
          />

          <Controller
            control={form.control}
            name="color"
            render={({ field, fieldState }) => (
              <ColorInput
                label="رنگ"
                format="hex"
                swatches={[...CATEGORY_COLORS]}
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
                withEyeDropper={false}
              />
            )}
          />

          <Group justify="flex-end" mt="sm" gap="sm">
            <Button variant="default" onClick={onClose} disabled={isPending}>
              انصراف
            </Button>
            <Button type="submit" loading={isPending}>
              {isEdit ? "ذخیره تغییرات" : "ایجاد دسته‌بندی"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
