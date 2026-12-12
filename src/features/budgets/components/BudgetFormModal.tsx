import { useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Button,
  Group,
  Modal,
  Select,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { AlertCircle } from "lucide-react";
import { AmountInput } from "@/components/ui/AmountInput";
import { useCategories } from "@/features/categories/api/hooks";
import { extractErrorMessage } from "@/lib/errors";
import { applyFieldErrors } from "@/lib/form-errors";
import { useCreateBudget, useUpdateBudget } from "../api/hooks";
import { budgetSchema, type BudgetFormInput } from "../schemas";
import type { EditableBudget } from "../types";
import {
  JALALI_MONTH_OPTIONS,
  apiMonthToJalaliMonth,
  buildJalaliYearOptions,
  jalaliMonthToApiMonth,
} from "../utils/month";

const ALL_CATEGORIES_VALUE = "__ALL__";

interface BudgetFormModalProps {
  opened: boolean;
  onClose: () => void;
  budget?: EditableBudget | null;
  defaultMonth: string;
  onSaved?: (savedMonth: string) => void;
}

export function BudgetFormModal({
  opened,
  onClose,
  budget,
  defaultMonth,
  onSaved,
}: BudgetFormModalProps) {
  const isEdit = Boolean(budget);
  const createBudget = useCreateBudget();
  const updateBudget = useUpdateBudget();
  const { data: categories, isPending: categoriesPending } =
    useCategories("EXPENSE");

  const form = useForm<BudgetFormInput>({
    resolver: zodResolver(budgetSchema),
    defaultValues: {
      category: null,
      amount: undefined,
      month: defaultMonth,
    },
  });

  useEffect(() => {
    if (!opened) return;

    form.clearErrors();
    form.reset({
      category: budget ? budget.category : null,
      amount: budget?.amount,
      month: budget?.month ?? defaultMonth,
    });
  }, [opened, budget, defaultMonth, form]);

  const categoryOptions = useMemo(() => {
    const base = [
      { value: ALL_CATEGORIES_VALUE, label: "کل هزینه‌ها" },
      ...(categories ?? []).map((category) => ({
        value: String(category.id),
        label: category.name,
      })),
    ];

    if (
      budget?.category !== null &&
      budget?.category !== undefined &&
      !base.some((option) => option.value === String(budget.category))
    ) {
      base.push({
        value: String(budget.category),
        label: budget.categoryName ?? `دسته‌بندی #${budget.category}`,
      });
    }

    return base;
  }, [categories, budget]);

  const isPending = createBudget.isPending || updateBudget.isPending;

  const onSubmit = form.handleSubmit(async (values) => {
    form.clearErrors("root");

    const payload = {
      category: values.category,
      amount: values.amount,
      month: values.month,
    };

    try {
      if (budget) {
        await updateBudget.mutateAsync({ id: budget.id, payload });
      } else {
        await createBudget.mutateAsync(payload);
      }

      notifications.show({
        title: "موفق",
        message: isEdit ? "بودجه ویرایش شد." : "بودجه ایجاد شد.",
        color: "green",
      });
      onSaved?.(values.month);
      onClose();
    } catch (err) {
      const applied = applyFieldErrors(err, form.setError, [
        "category",
        "amount",
        "month",
      ] as const);

      const message = extractErrorMessage(err);
      if (!applied) {
        form.setError("root", { type: "server", message });
      }

      notifications.show({
        title: "خطا",
        message: applied ? "لطفاً خطاهای فرم را بررسی کنید." : message,
        color: "red",
      });
    }
  });

  const rootError = form.formState.errors.root?.message;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={isEdit ? "ویرایش بودجه" : "بودجه جدید"}
      centered
      radius="lg"
      size="md"
    >
      <form onSubmit={onSubmit} noValidate>
        <Stack gap="md">
          {rootError && (
            <Alert
              color="red"
              variant="light"
              radius="md"
              icon={<AlertCircle size={16} />}
            >
              {rootError}
            </Alert>
          )}

          <Controller
            control={form.control}
            name="category"
            render={({ field, fieldState }) => (
              <Select
                label="دسته‌بندی"
                placeholder="انتخاب دسته‌بندی"
                data={categoryOptions}
                value={
                  field.value === null
                    ? ALL_CATEGORIES_VALUE
                    : String(field.value)
                }
                onChange={(value) => {
                  if (!value || value === ALL_CATEGORIES_VALUE) {
                    field.onChange(null);
                  } else {
                    field.onChange(Number(value));
                  }
                }}
                allowDeselect={false}
                searchable
                disabled={categoriesPending}
                nothingFoundMessage="دسته‌بندی یافت نشد"
                description="برای تعیین سقف کل مخارج ماه، گزینه «کل هزینه‌ها» را انتخاب کنید."
                error={fieldState.error?.message}
              />
            )}
          />

          <Controller
            control={form.control}
            name="amount"
            render={({ field, fieldState }) => (
              <AmountInput
                label="مبلغ بودجه (تومان)"
                placeholder="مثلاً ۵٬۰۰۰٬۰۰۰"
                withAsterisk
                thousandSeparator=","
                allowDecimal={false}
                allowNegative={false}
                hideControls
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

          <Controller
            control={form.control}
            name="month"
            render={({ field, fieldState }) => {
              const jalali = apiMonthToJalaliMonth(field.value);
              const yearOptions = buildJalaliYearOptions(jalali.year);

              return (
                <div>
                  <SimpleGrid cols={2} spacing="sm">
                    <Select
                      label="ماه"
                      withAsterisk
                      allowDeselect={false}
                      data={JALALI_MONTH_OPTIONS}
                      value={String(jalali.month)}
                      onChange={(value) => {
                        if (!value) return;
                        field.onChange(
                          jalaliMonthToApiMonth({
                            year: jalali.year,
                            month: Number(value),
                          }),
                        );
                      }}
                      error={fieldState.error ? true : undefined}
                    />
                    <Select
                      label="سال"
                      withAsterisk
                      allowDeselect={false}
                      data={yearOptions}
                      value={String(jalali.year)}
                      onChange={(value) => {
                        if (!value) return;
                        field.onChange(
                          jalaliMonthToApiMonth({
                            year: Number(value),
                            month: jalali.month,
                          }),
                        );
                      }}
                      error={fieldState.error ? true : undefined}
                    />
                  </SimpleGrid>

                  {fieldState.error?.message && (
                    <Text size="xs" c="red" mt={4}>
                      {fieldState.error.message}
                    </Text>
                  )}
                </div>
              );
            }}
          />

          <Group justify="flex-end" mt="sm" gap="sm">
            <Button variant="default" onClick={onClose} disabled={isPending}>
              انصراف
            </Button>
            <Button type="submit" loading={isPending}>
              {isEdit ? "ذخیره تغییرات" : "ایجاد بودجه"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
