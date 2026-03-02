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
        background: "#111111",
        borderColor: "#252525",
      }}
    >
      <Text fz="lg" fw={700} style={{ fontFamily: "Aeonik, sans-serif" }}>
        {title}
      </Text>
      {subtitle ? (
        <Text fz="sm" c="#b9b9b9" mt={4} mb={16}>
          {subtitle}
        </Text>
      ) : null}
      {children}
    </Paper>
  );
};

export default PageSection;
