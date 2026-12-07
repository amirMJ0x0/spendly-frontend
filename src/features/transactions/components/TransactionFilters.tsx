import {
  Badge,
  Button,
  Grid,
  Group,
  Input,
  Paper,
  SegmentedControl,
  Select,
  Text,
  TextInput,
} from "@mantine/core";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type { Account } from "@/features/accounts/types";
import type { Category } from "@/features/categories/types";
import { JalaliDateRangePicker } from "@/components/ui/JalaliDatePicker";
import type { TransactionType } from "@/lib/types";

export interface TransactionFilterState {
  search: string;
  type?: TransactionType;
  accountId?: number;
  categoryId?: number;
  /** Gregorian ISO days, exactly what the API expects */
  range: [string | null, string | null];
}

interface TransactionFiltersProps {
  value: TransactionFilterState;
  onChange: (patch: Partial<TransactionFilterState>) => void;
  onReset: () => void;
  accounts: Account[];
  categories: Category[];
  activeCount: number;
}

const faNumber = new Intl.NumberFormat("fa-IR");

const TYPE_OPTIONS = [
  { label: "همه", value: "ALL" },
  { label: "درآمد", value: "INCOME" },
  { label: "هزینه", value: "EXPENSE" },
];

export function TransactionFilters({
  value,
  onChange,
  onReset,
  accounts,
  categories,
  activeCount,
}: TransactionFiltersProps) {
  const categoryOptions = categories
    .filter((category) => !value.type || category.type === value.type)
    .map((category) => ({ value: String(category.id), label: category.name }));

  return (
    <Paper p="md" radius="xl" withBorder className="mb-4 bg-white">
      <Group justify="space-between" mb="sm" gap="sm">
        <Group gap="xs">
          <SlidersHorizontal size={16} className="text-slate-500" />
          <Text size="sm" fw={700} className="text-slate-800">
            فیلترها
          </Text>
          {activeCount > 0 && (
            <Badge size="xs" variant="light" color="blue">
              {faNumber.format(activeCount)} فعال
            </Badge>
          )}
        </Group>

        <Button
          variant="subtle"
          color="gray"
          size="compact-sm"
          leftSection={<RotateCcw size={14} />}
          onClick={onReset}
          disabled={activeCount === 0}
        >
          پاک کردن
        </Button>
      </Group>

      <Grid gap="sm">
        <Grid.Col span={{ base: 12, md: 3 }}>
          <TextInput
            label="جست‌وجو"
            placeholder="عنوان یا توضیحات تراکنش..."
            leftSection={<Search size={16} />}
            value={value.search}
            onChange={(event) =>
              onChange({ search: event.currentTarget.value })
            }
          />
        </Grid.Col>

        <Grid.Col span={{ base: 12, sm: 6, md: 2 }}>
          <Input.Wrapper label="نوع تراکنش">
            <SegmentedControl
              fullWidth
              data={TYPE_OPTIONS}
              value={value.type ?? "ALL"}
              color="blue"
              onChange={(next) =>
                onChange({
                  type: next === "ALL" ? undefined : (next as TransactionType),
                  // A category belongs to a single type
                  categoryId: undefined,
                })
              }
            />
          </Input.Wrapper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, sm: 6, md: 2 }}>
          <Select
            label="حساب"
            placeholder="همه حساب‌ها"
            data={accounts.map((account) => ({
              value: String(account.id),
              label: account.name,
            }))}
            value={value.accountId ? String(value.accountId) : null}
            onChange={(next) =>
              onChange({ accountId: next ? Number(next) : undefined })
            }
            clearable
            searchable
            nothingFoundMessage="حسابی یافت نشد"
          />
        </Grid.Col>

        <Grid.Col span={{ base: 12, sm: 6, md: 2 }}>
          <Select
            label="دسته‌بندی"
            placeholder="همه دسته‌بندی‌ها"
            data={categoryOptions}
            value={value.categoryId ? String(value.categoryId) : null}
            onChange={(next) =>
              onChange({ categoryId: next ? Number(next) : undefined })
            }
            clearable
            searchable
            nothingFoundMessage="دسته‌بندی یافت نشد"
          />
        </Grid.Col>

        <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
          <JalaliDateRangePicker
            label="بازه زمانی"
            placeholder="از تاریخ تا تاریخ"
            value={value.range}
            onChange={(range) => onChange({ range })}
          />
        </Grid.Col>
      </Grid>
    </Paper>
  );
}
