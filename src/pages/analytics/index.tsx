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
      <Text fz="1.8rem" fw={800} mb="lg" style={{ fontFamily: "Aeonik, sans-serif" }}>
        Analytics
      </Text>

      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <PageSection title="Acquisition Channels" subtitle="User signups by source.">
            <Text size="sm" c="#c9c9c9" mb={8}>
              Organic (41%)
            </Text>
            <Progress value={41} color="brand" mb={12} />
            <Text size="sm" c="#c9c9c9" mb={8}>
              Social (28%)
            </Text>
            <Progress value={28} color="blue" mb={12} />
            <Text size="sm" c="#c9c9c9" mb={8}>
              Referral (19%)
            </Text>
            <Progress value={19} color="teal" mb={12} />
            <Text size="sm" c="#c9c9c9" mb={8}>
              Paid Ads (12%)
            </Text>
            <Progress value={12} color="orange" />
          </PageSection>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <PageSection title="Retention" subtitle="How well users are retained over time.">
            <Text size="sm" c="#c9c9c9" mb={8}>
              7-day retention: 78%
            </Text>
            <Progress value={78} color="green" mb={12} />
            <Text size="sm" c="#c9c9c9" mb={8}>
              30-day retention: 64%
            </Text>
            <Progress value={64} color="green" mb={12} />
            <Text size="sm" c="#c9c9c9" mb={8}>
              90-day retention: 48%
            </Text>
            <Progress value={48} color="yellow" />
          </PageSection>
        </Grid.Col>
      </Grid>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
