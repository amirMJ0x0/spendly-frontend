import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Group,
  Modal,
  Stack,
  Switch,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { AmountInput } from "@/components/ui/AmountInput";
import { extractErrorMessage } from "@/lib/errors";
import { applyFieldErrors } from "@/lib/form-errors";
import { accountSchema, type AccountFormInput } from "../schemas";
import { useCreateAccount, useUpdateAccount } from "../api/hooks";
import type { Account } from "../types";

interface AccountFormModalProps {
  opened: boolean;
  onClose: () => void;
  account?: Account | null;
}

export function AccountFormModal({
  opened,
  onClose,
  account,
}: AccountFormModalProps) {
  const isEdit = Boolean(account);
  const createAccount = useCreateAccount();
  const updateAccount = useUpdateAccount();

  const form = useForm<AccountFormInput>({
    resolver: zodResolver(accountSchema),
    defaultValues: { name: "", initial_balance: undefined, is_default: false },
  });

  useEffect(() => {
    if (!opened) return;

    form.reset({
      name: account?.name ?? "",
      initial_balance: account?.initial_balance,
      is_default: account?.is_default ?? false,
    });
  }, [opened, account, form]);

  const isPending = createAccount.isPending || updateAccount.isPending;

  const onSubmit = form.handleSubmit(async (values) => {
    const name = values.name.trim();

    try {
      if (account) {
        await updateAccount.mutateAsync({
          id: account.id,
          payload: { name, is_default: values.is_default },
        });
      } else {
        await createAccount.mutateAsync({
          name,
          is_default: values.is_default,
          ...(values.initial_balance !== undefined
            ? { initial_balance: values.initial_balance }
            : {}),
        });
      }

      notifications.show({
        title: "موفق",
        message: isEdit ? "حساب ویرایش شد." : "حساب ایجاد شد.",
        color: "green",
      });
      onClose();
    } catch (err) {
      const applied = applyFieldErrors(err, form.setError, [
        "name",
        "initial_balance",
        "is_default",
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
      title={isEdit ? "ویرایش حساب" : "حساب جدید"}
      centered
      radius="lg"
      size="md"
    >
      <form onSubmit={onSubmit} noValidate>
        <Stack gap="md">
          <TextInput
            label="نام حساب"
            placeholder="مثلاً حساب اصلی"
            withAsterisk
            {...form.register("name")}
            error={form.formState.errors.name?.message}
          />

          <Controller
            control={form.control}
            name="initial_balance"
            render={({ field, fieldState }) => (
              <AmountInput
                label="موجودی اولیه (تومان)"
                placeholder="مثلاً ۵۰۰٬۰۰۰"
                thousandSeparator=","
                allowDecimal={false}
                allowNegative
                hideControls
                disabled={isEdit}
                value={field.value ?? ""}
                onChange={(value) =>
                  field.onChange(
                    typeof value === "number"
                      ? value
                      : value === ""
                        ? undefined
                        : Number(value),
                  )
                }
                error={fieldState.error?.message}
                description={
                  isEdit
                    ? "موجودی اولیه فقط هنگام ایجاد حساب قابل تعیین است."
                    : "موجودی اولیه، مبلغی است که حساب با آن شروع می‌شود."
                }
              />
            )}
          />

          <Controller
            control={form.control}
            name="is_default"
            render={({ field }) => (
              <Switch
                label="حساب پیش‌فرض"
                description="حساب پیش‌فرض در فرم‌ها به‌صورت خودکار انتخاب می‌شود."
                checked={field.value}
                onChange={(event) =>
                  field.onChange(event.currentTarget.checked)
                }
              />
            )}
          />

          <Group justify="flex-end" mt="sm" gap="sm">
            <Button variant="default" onClick={onClose} disabled={isPending}>
              انصراف
            </Button>
            <Button type="submit" loading={isPending}>
              {isEdit ? "ذخیره تغییرات" : "ایجاد حساب"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
