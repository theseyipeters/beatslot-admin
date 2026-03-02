import { clearAuthSession, getAdminEmail } from "@/hooks/auth";
import { AppShell, Burger, Button, Group, NavLink, ScrollArea, Text } from "@mantine/core";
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
          main: { background: "#090909", color: "#F6F6F6", minHeight: "100vh" },
          header: { background: "#090909", borderColor: "#202020" },
          navbar: { background: "#0f0f0f", borderColor: "#202020" },
        }}
      >
        <AppShell.Header>
          <Group h="100%" px="md" justify="space-between">
            <Group>
              <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" color="#F6F6F6" />
              <Text fw={700} fz="lg" style={{ fontFamily: "Aeonik, sans-serif" }}>
                Beatslot Admin
              </Text>
            </Group>
            <Group gap="sm">
              {adminEmail ? (
                <Text c="#d0d0d0" fz="sm">
                  {adminEmail}
                </Text>
              ) : null}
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
                  label: { color: "#F6F6F6", fontWeight: 600 },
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
