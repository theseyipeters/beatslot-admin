import { Paper, Text } from "@mantine/core";

interface StatCardProps {
  label: string;
  value: string;
  delta: string;
}

const StatCard = ({ label, value, delta }: StatCardProps) => {
  const positive = delta.startsWith("+");

  return (
    <Paper
      p="md"
      radius="md"
      withBorder
      style={{
        background: "#121212",
        borderColor: "#252525",
      }}
    >
      <Text c="#c8c8c8" fz="sm">
        {label}
      </Text>
      <Text fz="1.8rem" fw={800} mt={4} style={{ fontFamily: "Aeonik, sans-serif" }}>
        {value}
      </Text>
      <Text c={positive ? "#15cc7a" : "#ff6b6b"} fz="sm" mt={8}>
        {delta} vs last 30 days
      </Text>
    </Paper>
  );
};

export default StatCard;
