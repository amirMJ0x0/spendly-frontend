export interface TransactionsFilterParams {
  account?: number;
  category?: number;
  type?: "INCOME" | "EXPENSE";
  date_from?: string;
  date_to?: string;
  search?: string;
  page?: number;
  page_size?: number;
}

export interface DateRangeParams {
  date_from: string;
  date_to: string;
}

export interface ReportFilterParams extends DateRangeParams {
  account?: number;
  category?: number;
  type?: "INCOME" | "EXPENSE";
}

export interface DashboardReportParams extends ReportFilterParams {
  previous_date_from?: string;
  previous_date_to?: string;
}

export interface CashflowReportParams extends ReportFilterParams {
  granularity?: "day" | "week" | "month";
}

export interface NotificationsListParams {
  page?: number;
  page_size?: number;
}

export const queryKeys = {
  user: {
    all: ["user"] as const,
    me: () => [...queryKeys.user.all, "me"] as const,
  },
  accounts: {
    all: ["accounts"] as const,
    list: () => [...queryKeys.accounts.all, "list"] as const,
    detail: (id: number) => [...queryKeys.accounts.all, "detail", id] as const,
  },
  categories: {
    all: ["categories"] as const,
    list: (type?: "INCOME" | "EXPENSE") =>
      [...queryKeys.categories.all, "list", { type }] as const,
    detail: (id: number) => [...queryKeys.categories.all, "detail", id] as const,
  },
  transactions: {
    all: ["transactions"] as const,
    list: (filters?: TransactionsFilterParams) =>
      [...queryKeys.transactions.all, "list", filters ?? {}] as const,
    detail: (id: number) =>
      [...queryKeys.transactions.all, "detail", id] as const,
  },
  budgets: {
    all: ["budgets"] as const,
    list: () => [...queryKeys.budgets.all, "list"] as const,
    detail: (id: number) => [...queryKeys.budgets.all, "detail", id] as const,
    progress: (id: number) =>
      [...queryKeys.budgets.all, "progress", id] as const,
  },
  reports: {
    all: ["reports"] as const,
    dashboard: (params: DashboardReportParams) =>
      [...queryKeys.reports.all, "dashboard", params] as const,
    summary: (params: ReportFilterParams) =>
      [...queryKeys.reports.all, "summary", params] as const,
    cashflow: (params: CashflowReportParams) =>
      [...queryKeys.reports.all, "cashflow", params] as const,
    accountBalances: (includeInactive?: boolean) =>
      [
        ...queryKeys.reports.all,
        "account-balances",
        { includeInactive: Boolean(includeInactive) },
      ] as const,
    budgetProgress: (month: string) =>
      [...queryKeys.reports.all, "budget-progress", month] as const,
  },
  notifications: {
    all: ["notifications"] as const,
    list: (params?: NotificationsListParams) =>
      [...queryKeys.notifications.all, "list", params ?? {}] as const,
    unreadCount: () =>
      [...queryKeys.notifications.all, "unread-count"] as const,
  },
} as const;