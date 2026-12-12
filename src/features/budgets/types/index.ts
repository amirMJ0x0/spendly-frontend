export interface Budget {
  id: number;
  category: number | null;
  amount: number;
  month: string;
  created_at: string;
  updated_at: string;
}

export interface BudgetPayload {
  category: number | null;
  amount: number;
  month: string;
}

export type UpdateBudgetPayload = Partial<BudgetPayload>;

export interface EditableBudget {
  id: number;
  category: number | null;
  categoryName?: string | null;
  amount: number;
  month: string;
}
