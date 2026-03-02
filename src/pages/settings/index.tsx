import DashboardLayout from "@/layouts/DashboardLayout";
import PageSection from "@/components/PageSection";
import { isAuthenticated } from "@/hooks/auth";
import { Button, Group, Switch, Text, TextInput } from "@mantine/core";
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
      <Text fz="1.8rem" fw={800} mb="lg" style={{ fontFamily: "Aeonik, sans-serif" }}>
        Settings
      </Text>

      <PageSection title="Admin Preferences" subtitle="Basic account and alert settings.">
        <Group grow mb="md">
          <TextInput label="Admin Name" placeholder="Seyi" defaultValue="Seyi" />
          <TextInput label="Notification Email" placeholder="admin@beatslot.com" defaultValue="admin@beatslot.com" />
        </Group>
        <Switch label="Email me daily dashboard summary" defaultChecked mb="md" />
        <Switch label="Enable suspicious activity alerts" defaultChecked mb="md" />
        <Button color="brand">Save Changes</Button>
      </PageSection>
    </DashboardLayout>
  );
};

export default SettingsPage;
