import type { TransactionType } from "@/lib/types";

export interface Category {
  id: number;
  name: string;
  slug: string;
  type: TransactionType;
  color: string;
  is_active: boolean;
  is_system: boolean;
  created_at: string;
  updated_at: string;
}

export interface CategoryPayload {
  name: string;
  type: TransactionType;
  color?: string;
}

/** نوع دسته‌بندی پس از ایجاد قابل تغییر نیست */
export type UpdateCategoryPayload = {
  name?: string;
  color?: string;
};
