/** نوع تراکنش/دسته‌بندی: درآمد یا هزینه */
export type TransactionType = "INCOME" | "EXPENSE";

/** شکل استاندارد پاسخ صفحه‌بندی‌شده DRF */
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
