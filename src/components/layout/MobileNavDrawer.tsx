import { Drawer, Stack } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { NAV_ITEMS } from "@/components/layout/navigation";

interface MobileNavDrawerProps {
  opened: boolean;
  onClose: () => void;
  currentPath: string;
}

export function MobileNavDrawer({
  opened,
  onClose,
  currentPath,
}: MobileNavDrawerProps) {
  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      title="منوی Spendly"
      padding="md"
      size="xs"
      position="right"
    >
      <Stack gap="xs">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.to;

          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium no-underline transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </Stack>
    </Drawer>
  );
}
