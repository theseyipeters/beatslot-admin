import DashboardLayout from "@/layouts/DashboardLayout";
import PageSection from "@/components/PageSection";
import StatCard from "@/components/StatCard";
import { clearAuthSession, isAuthenticated } from "@/hooks/auth";
import { adminApi } from "@/lib/api";
import { OverviewResponse } from "@/lib/types";
import { Badge, Grid, Group, Progress, SimpleGrid, Table, Text } from "@mantine/core";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const DashboardPage = () => {
  const router = useRouter();
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated()) return void router.replace("/login");

    setError("");
    adminApi
      .getOverview()
      .then((response) => setData(response))
      .catch((requestError: unknown) => {
        const message =
          requestError instanceof Error ? requestError.message : "Failed to load dashboard";
        setError(message);
        if (message.toLowerCase().includes("unauthorized")) {
          clearAuthSession();
          router.replace("/login");
        }
      });
  }, [router]);

  return (
    <DashboardLayout title="Overview">
      <Group justify="space-between" mb="lg">
        <div>
          <Text fz="1.8rem" fw={800} style={{ fontFamily: "Aeonik, sans-serif" }}>
            Platform Overview
          </Text>
          <Text c="#b8b8b8">Track performance, user activity, and financial health in real time.</Text>
        </div>
        <Badge color="brand" variant="filled" size="lg">
          Last updated: live
        </Badge>
      </Group>

      {error ? (
        <Text c="#ff6b6b" mb="md">
          {error}
        </Text>
      ) : null}

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} mb="lg">
        {(data?.metrics || []).map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </SimpleGrid>

      <Grid>
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <PageSection title="Recent Users" subtitle="Newly joined users and current access state.">
            <Table withTableBorder withColumnBorders highlightOnHover horizontalSpacing="md" verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Name</Table.Th>
                  <Table.Th>Email</Table.Th>
                  <Table.Th>Plan</Table.Th>
                  <Table.Th>Status</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {(data?.recentUsers || []).map((row) => (
                  <Table.Tr key={row.email}>
                    <Table.Td>{row.name}</Table.Td>
                    <Table.Td>{row.email}</Table.Td>
                    <Table.Td>{row.plan}</Table.Td>
                    <Table.Td>
                      <Badge color={row.status === "Active" ? "green" : "orange"}>{row.status}</Badge>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </PageSection>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 4 }}>
          <PageSection title="Service Health" subtitle="Current uptime and queue processing status.">
            <Text size="sm" c="#c9c9c9">
              API Uptime
            </Text>
            <Progress value={data?.serviceHealth.apiUptime || 0} color="teal" mt={8} mb={14} />
            <Text size="sm" c="#c9c9c9">
              Queue Throughput
            </Text>
            <Progress
              value={data?.serviceHealth.queueThroughput || 0}
              color="brand"
              mt={8}
              mb={14}
            />
            <Text size="sm" c="#c9c9c9">
              Payment Processor
            </Text>
            <Progress value={data?.serviceHealth.paymentProcessor || 0} color="green" mt={8} />
          </PageSection>
        </Grid.Col>
      </Grid>
    </DashboardLayout>
  );
};

export default DashboardPage;
