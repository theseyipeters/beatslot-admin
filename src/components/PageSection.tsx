import { Group, Paper, Text } from "@mantine/core";
import { ReactNode } from "react";

interface PageSectionProps {
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  children: ReactNode;
}

const PageSection = ({ title, subtitle, rightSlot, children }: PageSectionProps) => {
  return (
    <Paper radius="md" p="lg" className="bs-surface">
      <Group justify="space-between" align="flex-start" mb={subtitle ? 6 : 14}>
        <div>
          <Text fz="lg" fw={800} style={{ fontFamily: "Aeonik, sans-serif" }}>
            {title}
          </Text>
          {subtitle ? (
            <Text fz="sm" c="dimmed" mt={4}>
              {subtitle}
            </Text>
          ) : null}
        </div>
        {rightSlot || null}
      </Group>
      <div style={{ marginTop: subtitle ? 16 : 0 }}>{children}</div>
    </Paper>
  );
};

export default PageSection;
