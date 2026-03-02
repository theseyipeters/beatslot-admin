import { clearAuthSession, getAdminEmail } from "@/hooks/auth";
import {
  AppShell,
  Burger,
  Button,
  Group,
  NavLink,
  ScrollArea,
  Text,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Head from "next/head";
import { useRouter } from "next/router";
import { ReactNode } from "react";

const navItems = [
  { label: "Overview", href: "/dashboard" },
  { label: "Users", href: "/users" },
  { label: "Analytics", href: "/analytics" },
  { label: "Settings", href: "/settings" },
];

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
}

const DashboardLayout = ({ children, title = "Overview" }: DashboardLayoutProps) => {
  const router = useRouter();
  const [opened, { toggle }] = useDisclosure();
  const adminEmail = getAdminEmail();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light");

  const onLogout = () => {
    clearAuthSession();
    router.push("/login");
  };

  return (
    <>
      <Head>
        <title>{`Beatslot Admin | ${title}`}</title>
      </Head>
      <AppShell
        header={{ height: 70 }}
        navbar={{ width: 270, breakpoint: "sm", collapsed: { mobile: !opened } }}
        padding="md"
        styles={{
          main: { background: "var(--bs-bg)", color: "var(--bs-text)", minHeight: "100vh" },
          header: { background: "var(--bs-bg)", borderColor: "var(--bs-border)" },
          navbar: { background: "var(--bs-nav)", borderColor: "var(--bs-border)" },
        }}
      >
        <AppShell.Header>
          <Group h="100%" px="md" justify="space-between">
            <Group>
              <Burger
                opened={opened}
                onClick={toggle}
                hiddenFrom="sm"
                size="sm"
                color="var(--bs-text)"
              />
              <Text fw={700} fz="lg" style={{ fontFamily: "Aeonik, sans-serif" }}>
                Beatslot Admin
              </Text>
            </Group>
            <Group gap="sm">
              {adminEmail ? (
                <Text c="dimmed" fz="sm">
                  {adminEmail}
                </Text>
              ) : null}
              <Button
                variant="default"
                radius="md"
                onClick={() => setColorScheme(computedColorScheme === "dark" ? "light" : "dark")}
              >
                {computedColorScheme === "dark" ? "Light mode" : "Dark mode"}
              </Button>
              <Button variant="filled" color="brand" radius="md" onClick={onLogout}>
                Logout
              </Button>
            </Group>
          </Group>
        </AppShell.Header>

        <AppShell.Navbar p="md">
          <ScrollArea>
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                label={item.label}
                active={router.pathname === item.href}
                onClick={() => router.push(item.href)}
                mb={5}
                styles={{
                  root: {
                    borderRadius: 8,
                    background: router.pathname === item.href ? "rgba(186,0,0,0.18)" : "transparent",
                  },
                  label: { color: "var(--bs-text)", fontWeight: 600 },
                }}
              />
            ))}
          </ScrollArea>
        </AppShell.Navbar>

        <AppShell.Main>{children}</AppShell.Main>
      </AppShell>
    </>
  );
};

export default DashboardLayout;
