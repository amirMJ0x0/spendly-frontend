import { Button, Paper, SegmentedControl, Select, Text } from "@mantine/core";
import { RotateCcw } from "lucide-react";
import { JalaliDatePicker } from "@/components/ui/JalaliDatePicker";
import type { Account } from "@/features/accounts";
import type { Category } from "@/features/categories";
import type { TransactionType } from "@/lib/types";
import type { DatePreset } from "../utils/search";

interface DashboardFiltersProps {
  preset: DatePreset;
  dateFrom: string;
  dateTo: string;
  invalidRange: boolean;
  account?: number;
  category?: number;
  type?: TransactionType;
  accounts: Account[];
  categories: Category[];
  onPresetChange: (preset: DatePreset) => void;
  onCustomDateChange: (nextFrom: string, nextTo: string) => void;
  onAccountChange: (account?: number) => void;
  onCategoryChange: (category?: number) => void;
  onTypeChange: (type?: TransactionType) => void;
  onResetFilters: () => void;
}

const PRESET_OPTIONS: Array<{ label: string; value: DatePreset }> = [
  { label: "این ماه", value: "this_month" },
  { label: "ماه قبل", value: "last_month" },
  { label: "۷ روز اخیر", value: "last_7_days" },
  { label: "۳۰ روز اخیر", value: "last_30_days" },
  { label: "بازه دلخواه", value: "custom" },
];

const TYPE_OPTIONS = [
  { label: "درآمد", value: "INCOME" },
  { label: "هزینه", value: "EXPENSE" },
];

export function DashboardFilters({
  preset,
  dateFrom,
  dateTo,
  invalidRange,
  account,
  category,
  type,
  accounts,
  categories,
  onPresetChange,
  onCustomDateChange,
  onAccountChange,
  onCategoryChange,
  onTypeChange,
  onResetFilters,
}: DashboardFiltersProps) {
  const hasSecondaryFilters = Boolean(account || category || type);

  const accountOptions = accounts.map((item) => ({
    value: String(item.id),
    label: item.name,
  }));

  const filteredCategories = type
    ? categories.filter((item) => item.type === type)
    : categories;

  const categoryOptions = filteredCategories.map((item) => ({
    value: String(item.id),
    label: item.name,
  }));

  return (
    <Paper
      radius="xl"
      withBorder
      p="md"
      mb="md"
      className="border-slate-200 bg-white"
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="max-w-full overflow-x-auto">
            <SegmentedControl
              size="xs"
              radius="md"
              color="blue"
              value={preset}
              data={PRESET_OPTIONS}
              onChange={(value) => onPresetChange(value as DatePreset)}
            />
          </div>

          {hasSecondaryFilters && (
            <Button
              size="xs"
              variant="subtle"
              color="gray"
              leftSection={<RotateCcw size={13} />}
              onClick={onResetFilters}
            >
              پاک کردن فیلترها
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {preset === "custom" && (
            <>
              <JalaliDatePicker
                label="از تاریخ"
                value={dateFrom}
                onChange={(next) => {
                  if (next) onCustomDateChange(next, dateTo);
                }}
                error={invalidRange ? "تاریخ شروع بعد از پایان است" : undefined}
              />
              <JalaliDatePicker
                label="تا تاریخ"
                value={dateTo}
                onChange={(next) => {
                  if (next) onCustomDateChange(dateFrom, next);
                }}
                error={invalidRange ? "تاریخ پایان قبل از شروع است" : undefined}
              />
            </>
          )}

          <Select
            label="حساب"
            placeholder="همه حساب‌ها"
            size="sm"
            radius="md"
            clearable
            searchable
            nothingFoundMessage="حسابی پیدا نشد"
            data={accountOptions}
            value={account ? String(account) : null}
            onChange={(next) =>
              onAccountChange(next ? Number(next) : undefined)
            }
          />

          <Select
            label="دسته‌بندی"
            placeholder="همه دسته‌بندی‌ها"
            size="sm"
            radius="md"
            clearable
            searchable
            nothingFoundMessage="دسته‌بندی پیدا نشد"
            data={categoryOptions}
            value={category ? String(category) : null}
            onChange={(next) =>
              onCategoryChange(next ? Number(next) : undefined)
            }
          />

          <Select
            label="نوع تراکنش"
            placeholder="همه"
            size="sm"
            radius="md"
            clearable
            data={TYPE_OPTIONS}
            value={type ?? null}
            onChange={(next) =>
              onTypeChange((next as TransactionType | null) ?? undefined)
            }
          />
        </div>

        {invalidRange && (
          <Text size="xs" fw={600} className="text-rose-600">
            تاریخ شروع نمی‌تواند بعد از تاریخ پایان باشد. برای مشاهده گزارش، بازه
            معتبر انتخاب کنید.
          </Text>
        )}
      </div>
    </Paper>
  );
}
