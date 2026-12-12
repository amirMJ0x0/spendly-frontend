import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import type { DefaultValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Anchor,
  Button,
  Group,
  Modal,
  SegmentedControl,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useNavigate } from "@tanstack/react-router";
import { AmountInput } from "@/components/ui/AmountInput";
import { JalaliDatePicker } from "@/components/ui/JalaliDatePicker";
import { useAccounts } from "@/features/accounts/api/hooks";
import { useCategories } from "@/features/categories/api/hooks";
import { extractErrorMessage } from "@/lib/errors";
import { applyFieldErrors } from "@/lib/form-errors";
import { toApiDate } from "@/lib/format";
import { useCreateTransaction, useUpdateTransaction } from "../api/hooks";
import { transactionSchema, type TransactionFormInput } from "../schemas";
import type { Transaction } from "../types";

interface TransactionFormModalProps {
  opened: boolean;
  onClose: () => void;
  transaction?: Transaction | null;
}

const TYPE_OPTIONS = [
  { label: "هزینه", value: "EXPENSE" },
  { label: "درآمد", value: "INCOME" },
];

const EMPTY_FORM: DefaultValues<TransactionFormInput> = {
  type: "EXPENSE",
  amount: undefined,
  title: "",
  category: undefined,
  account: undefined,
  transaction_date: toApiDate(new Date()),
  description: "",
};

export function TransactionFormModal({
  opened,
  onClose,
  transaction,
}: TransactionFormModalProps) {
  const isEdit = Boolean(transaction);
  const navigate = useNavigate();
  const createTransaction = useCreateTransaction();
  const updateTransaction = useUpdateTransaction();
  const { data: accounts, isPending: accountsPending } = useAccounts();

  const form = useForm<TransactionFormInput>({
    resolver: zodResolver(transactionSchema),
    defaultValues: EMPTY_FORM,
  });

  const watchedType = useWatch({ control: form.control, name: "type" });
  const { data: categories, isPending: categoriesPending } =
    useCategories(watchedType);

  const defaultAccountId =
    accounts?.find((account) => account.is_default)?.id ?? accounts?.[0]?.id;

  useEffect(() => {
    if (!opened) return;

    form.reset({
      type: transaction?.type ?? "EXPENSE",
      amount: transaction?.amount,
      title: transaction?.title ?? "",
      category: transaction?.category.id,
      account: transaction?.account.id ?? defaultAccountId,
      transaction_date: transaction?.transaction_date ?? toApiDate(new Date()),
      description: transaction?.description ?? "",
    });
  }, [opened, transaction, form, defaultAccountId]);

  const isPending = createTransaction.isPending || updateTransaction.isPending;
  const noAccounts = !accountsPending && accounts?.length === 0;

  const onSubmit = form.handleSubmit(async (values) => {
    const payload = {
      type: values.type,
      amount: values.amount,
      title: values.title.trim(),
      category: values.category,
      account: values.account,
      transaction_date: values.transaction_date,
      description: values.description?.trim() ?? "",
    };

    try {
      if (transaction) {
        await updateTransaction.mutateAsync({ id: transaction.id, payload });
      } else {
        await createTransaction.mutateAsync(payload);
      }

      notifications.show({
        title: "موفق",
        message: isEdit ? "تراکنش ویرایش شد." : "تراکنش ثبت شد.",
        color: "green",
      });
      onClose();
    } catch (err) {
      const applied = applyFieldErrors(err, form.setError, [
        "type",
        "amount",
        "title",
        "category",
        "account",
        "transaction_date",
        "description",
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
      title={isEdit ? "ویرایش تراکنش" : "تراکنش جدید"}
      centered
      radius="lg"
      size="lg"
    >
      <form onSubmit={onSubmit} noValidate>
        <Stack gap="md">
          {noAccounts && (
            <Alert
              color="orange"
              variant="light"
              radius="md"
              title="حسابی ندارید"
            >
              <Text size="sm">
                برای ثبت تراکنش ابتدا یک حساب بسازید.{" "}
                <Anchor
                  component="button"
                  type="button"
                  size="sm"
                  onClick={() => navigate({ to: "/accounts" })}
                >
                  ساخت حساب
                </Anchor>
              </Text>
            </Alert>
          )}

          <Controller
            control={form.control}
            name="type"
            render={({ field }) => (
              <div>
                <Text size="sm" fw={500} mb={6} className="text-slate-700">
                  نوع تراکنش
                </Text>
                <SegmentedControl
                  fullWidth
                  data={TYPE_OPTIONS}
                  value={field.value}
                  onChange={(value) => {
                    field.onChange(value as TransactionFormInput["type"]);
                    // دسته‌بندی‌ها به یک نوع خاص تعلق دارند
                    form.resetField("category");
                  }}
                />
              </div>
            )}
          />

          <Controller
            control={form.control}
            name="amount"
            render={({ field, fieldState }) => (
              <AmountInput
                label="مبلغ"
                placeholder="۰"
                style={{ fontWeight: 500 }}
                withAsterisk
                thousandSeparator=","
                allowDecimal={false}
                allowNegative={false}
                hideControls
                suffix=" تومان"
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
              />
            )}
          />

          <TextInput
            label="عنوان"
            placeholder="مثلاً خرید از سوپرمارکت"
            withAsterisk
            {...form.register("title")}
            error={form.formState.errors.title?.message}
          />

          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            <Controller
              control={form.control}
              name="category"
              render={({ field, fieldState }) => (
                <Select
                  label="دسته‌بندی"
                  placeholder="انتخاب دسته‌بندی"
                  withAsterisk
                  data={(categories ?? []).map((category) => ({
                    value: String(category.id),
                    label: category.name,
                  }))}
                  value={field.value ? String(field.value) : null}
                  onChange={(value) =>
                    field.onChange(value ? Number(value) : undefined)
                  }
                  disabled={categoriesPending}
                  searchable
                  nothingFoundMessage="دسته‌بندی یافت نشد"
                  error={fieldState.error?.message}
                />
              )}
            />

            <Controller
              control={form.control}
              name="account"
              render={({ field, fieldState }) => (
                <Select
                  label="حساب"
                  placeholder="انتخاب حساب"
                  withAsterisk
                  data={(accounts ?? []).map((account) => ({
                    value: String(account.id),
                    label: account.name,
                  }))}
                  value={field.value ? String(field.value) : null}
                  onChange={(value) =>
                    field.onChange(value ? Number(value) : undefined)
                  }
                  disabled={accountsPending}
                  nothingFoundMessage="حسابی یافت نشد"
                  error={fieldState.error?.message}
                />
              )}
            />
          </SimpleGrid>

          <Controller
            control={form.control}
            name="transaction_date"
            render={({ field, fieldState }) => (
              <JalaliDatePicker
                label="تاریخ تراکنش"
                placeholder="انتخاب تاریخ"
                withAsterisk
                value={field.value || null}
                onChange={(value) => field.onChange(value ?? "")}
                error={fieldState.error?.message}
              />
            )}
          />

          <Textarea
            label="توضیحات (اختیاری)"
            placeholder="جزئیات بیشتر درباره این تراکنش..."
            autosize
            minRows={2}
            {...form.register("description")}
            error={form.formState.errors.description?.message}
          />

          <Group justify="flex-end" mt="sm" gap="sm">
            <Button variant="default" onClick={onClose} disabled={isPending}>
              انصراف
            </Button>
            <Button type="submit" loading={isPending} disabled={noAccounts}>
              {isEdit ? "ذخیره تغییرات" : "ثبت تراکنش"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
