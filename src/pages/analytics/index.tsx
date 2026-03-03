import DashboardLayout from "@/layouts/DashboardLayout";
import PageSection from "@/components/PageSection";
import { isAuthenticated } from "@/hooks/auth";
import { Grid, Progress, Text } from "@mantine/core";
import { useRouter } from "next/router";
import { useEffect } from "react";

const AnalyticsPage = () => {
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <DashboardLayout title="Analytics">
      <Text fz="2rem" fw={900} mb="lg" style={{ fontFamily: "Aeonik, sans-serif", lineHeight: 1.08 }}>
        Analytics
      </Text>

      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <PageSection title="Acquisition Channels" subtitle="How users are discovering Beatslot.">
            <Text size="sm" c="dimmed" mb={8} fw={700}>
              Organic (41%)
            </Text>
            <Progress value={41} color="brand" mb={14} radius="xl" size="lg" />
            <Text size="sm" c="dimmed" mb={8} fw={700}>
              Social (28%)
            </Text>
            <Progress value={28} color="blue" mb={14} radius="xl" size="lg" />
            <Text size="sm" c="dimmed" mb={8} fw={700}>
              Referral (19%)
            </Text>
            <Progress value={19} color="teal" mb={14} radius="xl" size="lg" />
            <Text size="sm" c="dimmed" mb={8} fw={700}>
              Paid Ads (12%)
            </Text>
            <Progress value={12} color="orange" radius="xl" size="lg" />
          </PageSection>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <PageSection title="Retention" subtitle="Active user quality over time.">
            <Text size="sm" c="dimmed" mb={8} fw={700}>
              7-day retention: 78%
            </Text>
            <Progress value={78} color="green" mb={14} radius="xl" size="lg" />
            <Text size="sm" c="dimmed" mb={8} fw={700}>
              30-day retention: 64%
            </Text>
            <Progress value={64} color="green" mb={14} radius="xl" size="lg" />
            <Text size="sm" c="dimmed" mb={8} fw={700}>
              90-day retention: 48%
            </Text>
            <Progress value={48} color="yellow" radius="xl" size="lg" />
          </PageSection>
        </Grid.Col>
      </Grid>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
