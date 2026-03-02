import { Paper, Text } from "@mantine/core";
import { ReactNode } from "react";

interface PageSectionProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

const PageSection = ({ title, subtitle, children }: PageSectionProps) => {
  return (
    <Paper
      withBorder
      radius="md"
      p="lg"
      style={{
        background: "var(--bs-surface)",
        borderColor: "var(--bs-border)",
      }}
    >
      <Text fz="lg" fw={700} style={{ fontFamily: "Aeonik, sans-serif" }}>
        {title}
      </Text>
      {subtitle ? (
        <Text fz="sm" c="dimmed" mt={4} mb={16}>
          {subtitle}
        </Text>
      ) : null}
      {children}
    </Paper>
  );
};

export default PageSection;
