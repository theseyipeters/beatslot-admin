import DashboardLayout from "@/layouts/DashboardLayout";
import PageSection from "@/components/PageSection";
import { isAuthenticated } from "@/hooks/auth";
import { Button, Grid, Group, Paper, Switch, Text, TextInput } from "@mantine/core";
import { useRouter } from "next/router";
import { useEffect } from "react";

const SettingsPage = () => {
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <DashboardLayout title="Settings">
      <Text fz="2rem" fw={900} mb="lg" style={{ fontFamily: "Aeonik, sans-serif", lineHeight: 1.08 }}>
        Settings
      </Text>

      <Grid>
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <PageSection title="Admin Preferences" subtitle="Basic account profile and alert configuration.">
            <Group grow mb="md">
              <TextInput label="Admin Name" placeholder="Seyi" defaultValue="Seyi" size="md" />
              <TextInput
                label="Notification Email"
                placeholder="admin@beatslot.com"
                defaultValue="admin@beatslot.com"
                size="md"
              />
            </Group>
            <Switch label="Email me daily dashboard summary" defaultChecked mb="md" size="md" />
            <Switch label="Enable suspicious activity alerts" defaultChecked mb="xl" size="md" />
            <Button color="brand" size="md">
              Save Changes
            </Button>
          </PageSection>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 4 }}>
          <Paper p="lg" radius="md" className="bs-surface">
            <Text fz="xs" c="dimmed" tt="uppercase" fw={700} style={{ letterSpacing: "0.08em" }}>
              Workspace Health
            </Text>
            <Text fw={800} fz="1.1rem" mt={6} style={{ fontFamily: "Aeonik, sans-serif" }}>
              Configuration Ready
            </Text>
            <Text c="dimmed" mt={8}>
              Your admin panel is connected and authentication is active. Update preferences and save.
            </Text>
          </Paper>
        </Grid.Col>
      </Grid>
    </DashboardLayout>
  );
};

export default SettingsPage;
