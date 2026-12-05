import type { ReactNode } from "react";
import { Paper, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <Paper
      p="xl"
      radius="xl"
      className="border border-dashed border-slate-300 bg-white"
    >
      <Stack align="center" gap="sm">
        <ThemeIcon size={52} radius="xl" variant="light" color="blue">
          <Icon size={24} />
        </ThemeIcon>
        <Title order={3} fz={17} fw={700} className="text-slate-800">
          {title}
        </Title>
        {description && (
          <Text size="sm" c="dimmed" maw={380} ta="center">
            {description}
          </Text>
        )}
        {action}
      </Stack>
    </Paper>
  );
}
