import type { ReactNode } from "react";
import { Box, Group, Text, Title } from "@mantine/core";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <Group justify="space-between" align="flex-start" wrap="wrap" mb="lg">
      <Box>
        <Title order={2} fz={{ base: 24, sm: 28 }} fw={800} className="text-slate-900">
          {title}
        </Title>
        {description && (
          <Text size="sm" c="dimmed" mt={4}>
            {description}
          </Text>
        )}
      </Box>
      {actions}
    </Group>
  );
}
