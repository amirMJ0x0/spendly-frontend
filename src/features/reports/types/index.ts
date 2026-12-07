export interface DateRangeQuery {
  date_from: string;
  date_to: string;
}

export interface SummaryReport {
  date_from: string;
  date_to: string;
  income: number;
  expense: number;
  net: number;
}
