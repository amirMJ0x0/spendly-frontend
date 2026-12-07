import {
  ActionIcon,
  Badge,
  Group,
  Menu,
  Paper,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core";
import { EllipsisVertical, Pencil, Star, Trash2, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import type { Account } from "../types";

interface AccountCardProps {
  account: Account;
  onEdit: (account: Account) => void;
  onSetDefault: (account: Account) => void;
  onDeactivate: (account: Account) => void;
  settingDefault: boolean;
}

export function AccountCard({
  account,
  onEdit,
  onSetDefault,
  onDeactivate,
  settingDefault,
}: AccountCardProps) {
  return (
    <Paper p="lg" radius="xl" withBorder className="bg-white">
      <Stack gap="md">
        <Group justify="space-between" wrap="nowrap" align="flex-start">
          <Group gap="sm" wrap="nowrap">
            <ThemeIcon size={40} radius="xl" variant="light" color="blue">
              <Wallet size={19} />
            </ThemeIcon>
            <div>
              <Group gap={6} wrap="nowrap">
                <Text fw={700} className="text-slate-900" lineClamp={1}>
                  {account.name}
                </Text>
                {account.is_default && (
                  <Badge size="xs" variant="light" color="blue">
                    پیش‌فرض
                  </Badge>
                )}
              </Group>
              <Text size="xs" c="dimmed" mt={2}>
                موجودی اولیه: {formatCurrency(account.initial_balance)} تومان
              </Text>
            </div>
          </Group>

          <Menu shadow="md" width={200} position="bottom-end">
            <Menu.Target>
              <ActionIcon
                variant="subtle"
                color="gray"
                aria-label={`گزینه‌های ${account.name}`}
              >
                <EllipsisVertical size={17} />
              </ActionIcon>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Item
                leftSection={<Pencil size={15} />}
                onClick={() => onEdit(account)}
              >
                ویرایش
              </Menu.Item>
              <Menu.Item
                leftSection={<Star size={15} />}
                disabled={account.is_default || settingDefault}
                onClick={() => onSetDefault(account)}
              >
                تعیین به‌عنوان پیش‌فرض
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item
                color="red"
                leftSection={<Trash2 size={15} />}
                onClick={() => onDeactivate(account)}
              >
                غیرفعال‌سازی
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>

        <div>
          <Text size="xs" c="dimmed">
            موجودی فعلی
          </Text>
          <Text
            fz={26}
            fw={800}
            className={account.balance < 0 ? "text-red-600" : "text-slate-900"}
          >
            {formatCurrency(account.balance)}{" "}
            <Text span size="sm" fw={500} c="dimmed">
              تومان
            </Text>
          </Text>
        </div>
      </Stack>
    </Paper>
  );
}
