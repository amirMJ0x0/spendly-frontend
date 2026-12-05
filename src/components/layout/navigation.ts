import {
  LayoutDashboard,
  PieChart,
  ReceiptText,
  Settings,
  Tags,
  Wallet,
} from "lucide-react";

export interface NavItem {
  label: string;
  to:
    | "/dashboard"
    | "/accounts"
    | "/categories"
    | "/transactions"
    | "/reports"
    | "/settings";
  icon: typeof LayoutDashboard;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "خلاصه", to: "/dashboard", icon: LayoutDashboard },
  { label: "حساب‌ها", to: "/accounts", icon: Wallet },
  { label: "دسته‌بندی‌ها", to: "/categories", icon: Tags },
  { label: "تراکنش‌ها", to: "/transactions", icon: ReceiptText },
  { label: "گزارش‌ها", to: "/reports", icon: PieChart },
  { label: "تنظیمات", to: "/settings", icon: Settings },
] as const;
