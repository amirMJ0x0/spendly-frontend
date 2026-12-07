import type { TransactionType } from "@/lib/types";

export interface AccountBrief {
  id: number;
  name: string;
}

export interface CategoryBrief {
  id: number;
  name: string;
  type: TransactionType;
}

export interface Transaction {
  id: number;
  account: AccountBrief;
  category: CategoryBrief;
  amount: number;
  type: TransactionType;
  title: string;
  description?: string;
  transaction_date: string;
  created_at: string;
  updated_at: string;
  account_balance: number;
}

export interface TransactionPayload {
  account: number;
  category: number;
  amount: number;
  type: TransactionType;
  title: string;
  description?: string;
  transaction_date: string;
}

/** PATCH accepts any subset of the create payload */
export type UpdateTransactionPayload = Partial<TransactionPayload>;
