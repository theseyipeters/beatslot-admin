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
      p="lg"
      radius="md"
      className="bs-surface"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: 3,
          width: "100%",
          background: "linear-gradient(90deg, rgba(186,0,0,0.95), rgba(186,0,0,0.35))",
        }}
      />
      <Text c="dimmed" fz="sm" fw={700} tt="uppercase" style={{ letterSpacing: "0.06em" }}>
        {label}
      </Text>
      <Text fz="2rem" fw={800} mt={8} style={{ fontFamily: "Aeonik, sans-serif", lineHeight: 1.1 }}>
        {value}
      </Text>
      <Text c={positive ? "var(--bs-success)" : "var(--bs-danger)"} fz="sm" mt={10} fw={700}>
        {delta} vs last 30 days
      </Text>
    </Paper>
  );
};

export default StatCard;
