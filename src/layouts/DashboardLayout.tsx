import { clearAuthSession, getAdminEmail } from "@/hooks/auth";
import {
  AppShell,
  Badge,
  Burger,
  Button,
  Group,
  NavLink,
  Paper,
  ScrollArea,
  Stack,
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
        header={{ height: 76 }}
        navbar={{ width: 286, breakpoint: "sm", collapsed: { mobile: !opened } }}
        padding="lg"
        styles={{
          main: { background: "transparent", color: "var(--bs-text)", minHeight: "100vh" },
          header: { background: "transparent", borderColor: "transparent" },
          navbar: {
            background: "transparent",
            borderColor: "transparent",
            paddingTop: 6,
          },
        }}
      >
        <AppShell.Header>
          <Paper radius="md" className="bs-surface" px="md" h="100%" style={{ margin: "8px 12px 0" }}>
            <Group h="100%" justify="space-between" wrap="nowrap">
              <Group gap="sm" wrap="nowrap">
                <Burger
                  opened={opened}
                  onClick={toggle}
                  hiddenFrom="sm"
                  size="sm"
                  color="var(--bs-text)"
                />
                <Text fw={800} fz="lg" style={{ fontFamily: "Aeonik, sans-serif", whiteSpace: "nowrap" }}>
                  Beatslot Admin
                </Text>
                <Badge variant="light" color="brand" visibleFrom="sm">
                  Control Center
                </Badge>
              </Group>

              <Group gap="sm" wrap="nowrap">
                {adminEmail ? (
                  <Text c="dimmed" fz="sm" visibleFrom="sm">
                    {adminEmail}
                  </Text>
                ) : null}
                <Button
                  variant="default"
                  radius="md"
                  size="sm"
                  onClick={() => setColorScheme(computedColorScheme === "dark" ? "light" : "dark")}
                >
                  {computedColorScheme === "dark" ? "Light" : "Dark"}
                </Button>
                <Button variant="filled" color="brand" radius="md" size="sm" onClick={onLogout}>
                  Logout
                </Button>
              </Group>
            </Group>
          </Paper>
        </AppShell.Header>

        <AppShell.Navbar p="sm">
          <Paper className="bs-surface" radius="md" p="md" h="100%">
            <Stack h="100%" gap="md">
              <div>
                <Text fz="xs" c="dimmed" fw={700} tt="uppercase" style={{ letterSpacing: "0.08em" }}>
                  Navigation
                </Text>
                <Text fw={800} fz="lg" mt={4} style={{ fontFamily: "Aeonik, sans-serif" }}>
                  Workspace
                </Text>
              </div>

              <ScrollArea flex={1}>
                {navItems.map((item) => (
                  <NavLink
                    key={item.href}
                    label={item.label}
                    active={router.pathname === item.href}
                    onClick={() => router.push(item.href)}
                    mb={6}
                    styles={{
                      root: {
                        borderRadius: 12,
                        border: "1px solid transparent",
                        background:
                          router.pathname === item.href
                            ? "linear-gradient(90deg, rgba(186,0,0,0.2), rgba(186,0,0,0.06))"
                            : "transparent",
                        borderColor:
                          router.pathname === item.href ? "rgba(186,0,0,0.35)" : "var(--bs-border)",
                      },
                      label: { color: "var(--bs-text)", fontWeight: 700 },
                    }}
                  />
                ))}
              </ScrollArea>

              <Paper p="sm" radius="md" style={{ background: "var(--bs-surface-alt)", border: "1px solid var(--bs-border)" }}>
                <Text fz="xs" c="dimmed" fw={700} tt="uppercase" style={{ letterSpacing: "0.08em" }}>
                  Status
                </Text>
                <Text fw={700} mt={4}>
                  Backend Connected
                </Text>
              </Paper>
            </Stack>
          </Paper>
        </AppShell.Navbar>

        <AppShell.Main>{children}</AppShell.Main>
      </AppShell>
    </>
  );
};

export default DashboardLayout;
