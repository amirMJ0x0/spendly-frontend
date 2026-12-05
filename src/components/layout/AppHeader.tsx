import {
  ActionIcon,
  Avatar,
  Badge,
  Burger,
  Group,
  Indicator,
  Menu,
  Popover,
  Text,
  UnstyledButton,
} from "@mantine/core";
import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, ChevronDown, CreditCard, LogOut, Settings } from "lucide-react";
import { NAV_ITEMS } from "./navigation";
import type { CurrentUser } from "@/features/auth/types";

interface AppHeaderProps {
  currentPath: string;
  drawerOpened: boolean;
  onToggleDrawer: () => void;
  user?: CurrentUser;
  unreadCount: number;
  onLogout: () => Promise<void>;
}

export function AppHeader({
  currentPath,
  drawerOpened,
  onToggleDrawer,
  user,
  unreadCount,
  onLogout,
}: AppHeaderProps) {
  const navigate = useNavigate();

  const displayName =
    user?.full_name || (user?.is_guest ? "کاربر مهمان" : "کاربر اسپندلی");
  const displaySubtitle = user?.is_guest ? "حساب موقت" : user?.email || "کاربر";
  const avatarFallback = (user?.full_name || user?.email || "ک").slice(0, 1);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* برند و منوی موبایل */}
        <Group gap="sm">
          <Burger
            opened={drawerOpened}
            onClick={onToggleDrawer}
            hiddenFrom="md"
            color="darkgray"
            size="sm"
            aria-label="باز کردن منو"
          />
          <Link
            to="/dashboard"
            className="flex items-center gap-2 no-underline"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
              <CreditCard size={18} />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              Spendly
            </span>
          </Link>
        </Group>

        {/* ناوبری اصلی دسکتاپ */}
        <nav
          aria-label="ناوبری اصلی"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.to;

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium no-underline transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* اعلان‌ها و منوی کاربر */}
        <Group gap="sm">
          <Popover width={320} position="bottom-end" shadow="md" withArrow>
            <Popover.Target>
              <ActionIcon
                variant="outline"
                color="darkgray"
                size="lg"
                radius="md"
                aria-label="اعلان‌ها"
              >
                <Indicator
                  inline
                  label={unreadCount > 0 ? unreadCount : undefined}
                  disabled={unreadCount === 0}
                  size={16}
                  color="red"
                >
                  <Bell size={18} />
                </Indicator>
              </ActionIcon>
            </Popover.Target>
            <Popover.Dropdown>
              <Group justify="space-between" mb="xs">
                <Text size="sm" fw={700}>
                  اعلان‌ها
                </Text>
                <Badge size="xs" variant="light" color="blue">
                  {unreadCount} خوانده‌نشده
                </Badge>
              </Group>
              <Text size="xs" c="dimmed">
                مدیریت کامل اعلان‌ها در گام‌های بعدی به این بخش متصل می‌شود.
              </Text>
            </Popover.Dropdown>
          </Popover>

          <Menu shadow="md" width={210} position="bottom-end">
            <Menu.Target>
              <UnstyledButton className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-2.5 py-1.5 transition hover:bg-slate-100">
                <Avatar
                  src={user?.profile_picture}
                  alt={displayName}
                  size={32}
                  radius="md"
                  color="blue"
                >
                  {avatarFallback}
                </Avatar>
                <div className="hidden text-right sm:block">
                  <Text size="xs" fw={700} lineClamp={1}>
                    {displayName}
                  </Text>
                  <Text size="11px" c="dimmed" lineClamp={1}>
                    {displaySubtitle}
                  </Text>
                </div>
                <ChevronDown size={14} className="text-slate-500" />
              </UnstyledButton>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Label>حساب کاربری</Menu.Label>
              <Menu.Item
                leftSection={<Settings size={15} />}
                onClick={() => navigate({ to: "/settings" })}
              >
                تنظیمات و پروفایل
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item
                color="red"
                leftSection={<LogOut size={15} />}
                onClick={onLogout}
              >
                خروج از حساب
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </div>
    </header>
  );
}
