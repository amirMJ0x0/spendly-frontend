import { ActionIcon, Badge, Group, Table, Text, Tooltip } from "@mantine/core";
import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { formatJalaliDate } from "@/lib/jalali";
import type { Transaction } from "../types";

interface TransactionTableProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

const HEADER_CLASS = "text-xs font-semibold text-slate-500";

export function TransactionTable({
  transactions,
  onEdit,
  onDelete,
}: TransactionTableProps) {
  return (
    <Table.ScrollContainer minWidth={900}>
      <Table
        verticalSpacing="sm"
        horizontalSpacing="md"
        highlightOnHover
        className="text-slate-800"
      >
        <Table.Thead>
          <Table.Tr className="bg-slate-50/80">
            <Table.Th className={HEADER_CLASS}>تراکنش</Table.Th>
            <Table.Th className={HEADER_CLASS}>دسته‌بندی</Table.Th>
            <Table.Th className={HEADER_CLASS}>حساب</Table.Th>
            <Table.Th className={HEADER_CLASS}>تاریخ</Table.Th>
            <Table.Th className={HEADER_CLASS}>نوع</Table.Th>
            <Table.Th className={HEADER_CLASS}>مبلغ</Table.Th>
            <Table.Th aria-label="عملیات" />
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {transactions.map((transaction) => {
            const isIncome = transaction.type === "INCOME";
            const signedAmount = isIncome
              ? transaction.amount
              : -transaction.amount;
            const Icon = isIncome ? ArrowDownLeft : ArrowUpRight;

            return (
              <Table.Tr key={transaction.id}>
                <Table.Td>
                  <Group gap="sm" wrap="nowrap">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        isIncome
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <Text
                        size="sm"
                        fw={600}
                        lineClamp={1}
                        className="text-slate-900"
                      >
                        {transaction.title}
                      </Text>
                      {transaction.description && (
                        <Text size="xs" c="dimmed" lineClamp={1}>
                          {transaction.description}
                        </Text>
                      )}
                    </div>
                  </Group>
                </Table.Td>

                <Table.Td>
                  <Badge variant="light" color="gray" radius="sm">
                    {transaction.category.name}
                  </Badge>
                </Table.Td>

                <Table.Td>
                  <Text size="sm" c="dimmed" lineClamp={1}>
                    {transaction.account.name}
                  </Text>
                </Table.Td>

                <Table.Td>
                  <Text size="sm" className="text-slate-600">
                    {formatJalaliDate(transaction.transaction_date)}
                  </Text>
                </Table.Td>

                <Table.Td>
                  <Badge
                    size="sm"
                    variant="light"
                    color={isIncome ? "green" : "red"}
                    radius="sm"
                  >
                    {isIncome ? "درآمد" : "هزینه"}
                  </Badge>
                </Table.Td>

                <Table.Td>
                  <Text
                    size="sm"
                    fw={700}
                    className={`${
                      isIncome ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {formatCurrency(signedAmount, { showSign: true })}{" "}
                    <Text span size="xs" fw={500} c="dimmed">
                      تومان
                    </Text>
                  </Text>
                </Table.Td>

                <Table.Td>
                  <Group gap={4} justify="flex-end" wrap="nowrap">
                    <Tooltip label="ویرایش">
                      <ActionIcon
                        variant="subtle"
                        color="gray"
                        aria-label={`ویرایش ${transaction.title}`}
                        onClick={() => onEdit(transaction)}
                      >
                        <Pencil size={16} />
                      </ActionIcon>
                    </Tooltip>
                    <Tooltip label="حذف">
                      <ActionIcon
                        variant="subtle"
                        color="red"
                        aria-label={`حذف ${transaction.title}`}
                        onClick={() => onDelete(transaction)}
                      >
                        <Trash2 size={16} />
                      </ActionIcon>
                    </Tooltip>
                  </Group>
                </Table.Td>
              </Table.Tr>
            );
          })}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
}
