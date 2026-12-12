import type { ReactNode } from "react";
import { Box, Group, Paper, Text } from "@mantine/core";

interface ReportCardProps {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}

/** The white panel every analytics block sits in. */
export function ReportCard({
  title,
  description,
  action,
  children,
}: ReportCardProps) {
  return (
    <Paper
      radius="xl"
      withBorder
      p="lg"
      className="h-full border-slate-200 bg-white"
      // Mantine's own `display: block` outranks a Tailwind `flex` utility.
      style={{ display: "flex", flexDirection: "column" }}
    >
      <Group justify="space-between" align="flex-start" mb="md" wrap="wrap" gap="xs">
        <Box>
          <Text size="sm" fw={700} className="text-slate-900">
            {title}
          </Text>
          {description && (
            <Text size="xs" c="dimmed" mt={2}>
              {description}
            </Text>
          )}
        </Box>
        {action}
      </Group>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </Paper>
  );
}
