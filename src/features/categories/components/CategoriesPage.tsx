import { useState } from "react";
import {
  ActionIcon,
  Alert,
  Badge,
  Box,
  Button,
  ColorSwatch,
  Group,
  Paper,
  SegmentedControl,
  Skeleton,
  Stack,
  Text,
  Tooltip,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { Pencil, Plus, Tags, Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { extractErrorMessage } from "@/lib/errors";
import type { TransactionType } from "@/lib/types";
import { useCategories, useDeactivateCategory } from "../api/hooks";
import type { Category } from "../types";
import { CategoryFormModal } from "./CategoryFormModal";

const TYPE_OPTIONS = [
  { label: "هزینه‌ها", value: "EXPENSE" },
  { label: "درآمدها", value: "INCOME" },
];

export function CategoriesPage() {
  const [type, setType] = useState<TransactionType>("EXPENSE");
  const {
    data: categories,
    isPending,
    isError,
    error,
    refetch,
  } = useCategories(type);
  const [formOpened, { open: openForm, close: closeForm }] =
    useDisclosure(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deactivatingCategory, setDeactivatingCategory] =
    useState<Category | null>(null);

  const deactivateCategory = useDeactivateCategory();

  const openCreate = () => {
    setEditingCategory(null);
    openForm();
  };

  const openEdit = (category: Category) => {
    setEditingCategory(category);
    openForm();
  };

  const handleDeactivate = async () => {
    if (!deactivatingCategory) return;

    await deactivateCategory.mutateAsync(deactivatingCategory.id);
    notifications.show({
      title: "موفق",
      message: "دسته‌بندی غیرفعال شد و از فهرست حذف می‌شود.",
      color: "green",
    });
  };

  return (
    <div>
      <PageHeader
        title="دسته‌بندی‌ها"
        description="دسته‌بندی‌های درآمد و هزینه را مدیریت کنید."
        actions={
          <Button leftSection={<Plus size={16} />} onClick={openCreate}>
            دسته‌بندی جدید
          </Button>
        }
      />

      <Box mb="md" maw={360}>
        <SegmentedControl
          fullWidth
          data={TYPE_OPTIONS}
          value={type}
          onChange={(value) => setType(value as TransactionType)}
        />
      </Box>

      {isPending && (
        <Stack gap="xs">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} height={56} radius="lg" />
          ))}
        </Stack>
      )}

      {isError && (
        <Alert color="red" title="خطا در دریافت دسته‌بندی‌ها" radius="lg">
          <Stack gap="sm" align="flex-start">
            <Text size="sm">{extractErrorMessage(error)}</Text>
            <Button size="xs" variant="light" onClick={() => refetch()}>
              تلاش دوباره
            </Button>
          </Stack>
        </Alert>
      )}

      {!isPending && !isError && categories && categories.length === 0 && (
        <EmptyState
          icon={Tags}
          title={
            type === "EXPENSE"
              ? "هنوز دسته‌بندی هزینه‌ای ندارید"
              : "هنوز دسته‌بندی درآمدی ندارید"
          }
          description="برای دسته‌بندی تراکنش‌ها، اولین دسته‌بندی خود را ایجاد کنید."
          action={
            <Button leftSection={<Plus size={16} />} onClick={openCreate}>
              ایجاد دسته‌بندی
            </Button>
          }
        />
      )}

      {!isPending && !isError && categories && categories.length > 0 && (
        <Stack gap="xs">
          {categories.map((category) => (
            <Paper
              key={category.id}
              p="sm"
              radius="lg"
              withBorder
              className="bg-white"
              style={{
                borderInlineStart: `4px solid ${category.color || "#94a3b8"}`,
              }}
            >
              <Group justify="space-between" wrap="nowrap" gap="sm">
                <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
                  <ColorSwatch
                    color={category.color || "#94a3b8"}
                    size={18}
                    radius="xl"
                  />
                  <Text fw={600} className="text-slate-900" lineClamp={1}>
                    {category.name}
                  </Text>
                  {category.is_system && (
                    <Badge size="xs" variant="light" color="gray">
                      سیستمی
                    </Badge>
                  )}
                </Group>

                <Group gap={4} wrap="nowrap">
                  {category.is_system ? (
                    <Tooltip label="دسته‌بندی سیستمی قابل ویرایش نیست">
                      <Box component="span" display="inline-flex">
                        <ActionIcon
                          variant="subtle"
                          color="gray"
                          disabled
                          aria-label={`ویرایش ${category.name}`}
                        >
                          <Pencil size={16} />
                        </ActionIcon>
                      </Box>
                    </Tooltip>
                  ) : (
                    <Tooltip label="ویرایش">
                      <ActionIcon
                        variant="subtle"
                        color="gray"
                        aria-label={`ویرایش ${category.name}`}
                        onClick={() => openEdit(category)}
                      >
                        <Pencil size={16} />
                      </ActionIcon>
                    </Tooltip>
                  )}

                  {category.is_system ? (
                    <Tooltip label="دسته‌بندی سیستمی قابل حذف نیست">
                      <Box component="span" display="inline-flex">
                        <ActionIcon
                          variant="subtle"
                          color="gray"
                          disabled
                          aria-label="غیرفعال‌سازی دسته‌بندی سیستمی"
                        >
                          <Trash2 size={16} />
                        </ActionIcon>
                      </Box>
                    </Tooltip>
                  ) : (
                    <Tooltip label="غیرفعال‌سازی">
                      <ActionIcon
                        variant="subtle"
                        color="red"
                        aria-label={`غیرفعال‌سازی ${category.name}`}
                        onClick={() => setDeactivatingCategory(category)}
                      >
                        <Trash2 size={16} />
                      </ActionIcon>
                    </Tooltip>
                  )}
                </Group>
              </Group>
            </Paper>
          ))}
        </Stack>
      )}

      <CategoryFormModal
        opened={formOpened}
        onClose={closeForm}
        category={editingCategory}
      />

      <ConfirmDialog
        opened={Boolean(deactivatingCategory)}
        onClose={() => setDeactivatingCategory(null)}
        title="غیرفعال‌سازی دسته‌بندی"
        description="دسته‌بندی از فهرست حذف می‌شود. اگر تراکنشی به آن وابسته باشد، حذف انجام نمی‌شود."
        confirmLabel="غیرفعال‌سازی"
        onConfirm={handleDeactivate}
      />
    </div>
  );
}
