import {
  LayoutDashboard,
  PiggyBank,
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
    | "/budgets"
    | "/settings";
  icon: typeof LayoutDashboard;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "داشبورد", to: "/dashboard", icon: LayoutDashboard },
  { label: "حساب‌ها", to: "/accounts", icon: Wallet },
  { label: "دسته‌بندی‌ها", to: "/categories", icon: Tags },
  { label: "تراکنش‌ها", to: "/transactions", icon: ReceiptText },
  { label: "بودجه‌ها", to: "/budgets", icon: PiggyBank },
  { label: "تنظیمات", to: "/settings", icon: Settings },
] as const;
