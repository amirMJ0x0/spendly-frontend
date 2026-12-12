import type { TransactionType } from "@/lib/types";

export interface DateRangeQuery {
  date_from: string;
  date_to: string;
}

export interface ReportFilterQuery extends DateRangeQuery {
  account?: number;
  category?: number;
  type?: TransactionType;
}

export interface DashboardReportQuery extends ReportFilterQuery {
  previous_date_from?: string;
  previous_date_to?: string;
}

export type CashflowGranularity = "day" | "week" | "month";

export interface CashflowReportQuery extends ReportFilterQuery {
  granularity?: CashflowGranularity;
}

export interface SummaryReport {
  from: string;
  to: string;
  income: number;
  expense: number;
  net: number;
}

export interface SpendingBreakdownRow {
  category_id: number | null;
  category_name: string | null;
  total: number;
  transaction_count: number;
  share_percent: number;
}

export interface AccountBalanceReportRow {
  account_id: number;
  name: string;
  balance: number;
}

export type BudgetStatus = "OK" | "WARNING" | "EXCEEDED";

export interface BudgetProgressReportRow {
  budget_id: number;
  category_id: number | null;
  category_name: string | null;
  amount: number;
  spent: number;
  remaining: number;
  utilization_percent: number;
  status: BudgetStatus;
}

export interface BudgetProgressReport {
  month: string;
  total_amount: number;
  total_spent: number;
  results: BudgetProgressReportRow[];
}

export interface DashboardReport {
  from: string;
  to: string;
  current: SummaryReport;
  previous: SummaryReport;
  expense_breakdown: SpendingBreakdownRow[];
  account_balances: AccountBalanceReportRow[];
  budgets: BudgetProgressReport;
}

export interface CashflowReportRow {
  date: string;
  income: number;
  expense: number;
  net: number;
}

export interface CashflowReport {
  from: string;
  to: string;
  granularity: CashflowGranularity;
  results: CashflowReportRow[];
}
