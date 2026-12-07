import { useState } from "react";
import {
  Alert,
  Button,
  Paper,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { Plus, Wallet } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { extractErrorMessage } from "@/lib/errors";
import { formatCurrency } from "@/lib/format";
import {
  useAccounts,
  useDeactivateAccount,
  useSetDefaultAccount,
} from "../api/hooks";
import type { Account } from "../types";
import { AccountCard } from "./AccountCard";
import { AccountFormModal } from "./AccountFormModal";

export function AccountsPage() {
  const { data: accounts, isPending, isError, error, refetch } = useAccounts();
  const [formOpened, { open: openForm, close: closeForm }] = useDisclosure(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);
  const [deactivatingAccount, setDeactivatingAccount] = useState<Account | null>(
    null,
  );

  const setDefaultAccount = useSetDefaultAccount();
  const deactivateAccount = useDeactivateAccount();

  const totalBalance = (accounts ?? []).reduce(
    (total, account) => total + account.balance,
    0,
  );

  const openCreate = () => {
    setEditingAccount(null);
    openForm();
  };

  const openEdit = (account: Account) => {
    setEditingAccount(account);
    openForm();
  };

  const handleSetDefault = (account: Account) => {
    setDefaultAccount.mutate(
      account.id,
      {
        onSuccess: () => {
          notifications.show({
            title: "موفق",
            message: `«${account.name}» به‌عنوان حساب پیش‌فرض تعیین شد.`,
            color: "green",
          });
        },
        onError: (err) => {
          notifications.show({
            title: "خطا",
            message: extractErrorMessage(err),
            color: "red",
          });
        },
      },
    );
  };

  const handleDeactivate = async () => {
    if (!deactivatingAccount) return;

    await deactivateAccount.mutateAsync(deactivatingAccount.id);
    notifications.show({
      title: "موفق",
      message: "حساب غیرفعال شد و از فهرست حذف می‌شود.",
      color: "green",
    });
  };

  return (
    <div>
      <PageHeader
        title="حساب‌ها"
        description="حساب‌های بانکی و کیف پول خود را مدیریت کنید."
        actions={
          <Button leftSection={<Plus size={16} />} onClick={openCreate}>
            حساب جدید
          </Button>
        }
      />

      {isPending && (
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} height={168} radius="xl" />
          ))}
        </SimpleGrid>
      )}

      {isError && (
        <Alert color="red" title="خطا در دریافت حساب‌ها" radius="lg">
          <Stack gap="sm" align="flex-start">
            <Text size="sm">{extractErrorMessage(error)}</Text>
            <Button size="xs" variant="light" onClick={() => refetch()}>
              تلاش دوباره
            </Button>
          </Stack>
        </Alert>
      )}

      {!isPending && !isError && accounts && accounts.length === 0 && (
        <EmptyState
          icon={Wallet}
          title="هنوز حسابی ندارید"
          description="برای شروع، اولین حساب یا کیف پول خود را ایجاد کنید."
          action={
            <Button leftSection={<Plus size={16} />} onClick={openCreate}>
              ایجاد حساب
            </Button>
          }
        />
      )}

      {!isPending && !isError && accounts && accounts.length > 0 && (
        <Stack gap="lg">
          <Paper p="lg" radius="xl" withBorder className="bg-white">
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              <div>
                <Text size="xs" c="dimmed">
                  موجودی کل
                </Text>
                <Text fz={26} fw={800} className="text-slate-900">
                  {formatCurrency(totalBalance)}{" "}
                  <Text span size="sm" fw={500} c="dimmed">
                    تومان
                  </Text>
                </Text>
              </div>
              <div>
                <Text size="xs" c="dimmed">
                  تعداد حساب‌های فعال
                </Text>
                <Text fz={26} fw={800} className="text-slate-900">
                  {new Intl.NumberFormat("fa-IR").format(accounts.length)}
                </Text>
              </div>
            </SimpleGrid>
          </Paper>

          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
            {accounts.map((account) => (
              <AccountCard
                key={account.id}
                account={account}
                onEdit={openEdit}
                onSetDefault={handleSetDefault}
                onDeactivate={setDeactivatingAccount}
                settingDefault={
                  setDefaultAccount.isPending &&
                  setDefaultAccount.variables === account.id
                }
              />
            ))}
          </SimpleGrid>
        </Stack>
      )}

      <AccountFormModal
        opened={formOpened}
        onClose={closeForm}
        account={editingAccount}
      />

      <ConfirmDialog
        opened={Boolean(deactivatingAccount)}
        onClose={() => setDeactivatingAccount(null)}
        title="غیرفعال‌سازی حساب"
        description="حساب از فهرست حذف می‌شود و امکان بازگردانی آن وجود ندارد. تراکنش‌های ثبت‌شده حفظ می‌شوند. اگر این حساب پیش‌فرض باشد، نشان «پیش‌فرض» به یک حساب دیگر منتقل می‌شود."
        confirmLabel="غیرفعال‌سازی"
        onConfirm={handleDeactivate}
      />
    </div>
  );
}
