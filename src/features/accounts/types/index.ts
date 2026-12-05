export interface Account {
  id: number;
  name: string;
  initial_balance: number;
  balance: number;
  is_active: boolean;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface AccountPayload {
  name: string;
  initial_balance?: number;
  is_default?: boolean;
}

export type UpdateAccountPayload = Partial<AccountPayload>;
