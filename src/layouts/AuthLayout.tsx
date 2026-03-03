import { Badge, Button, Group, Paper, Text, useComputedColorScheme, useMantineColorScheme } from "@mantine/core";
import Head from "next/head";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
}

const AuthLayout = ({ children, title = "Admin Login" }: AuthLayoutProps) => {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light");

  return (
    <>
      <Head>
        <title>{`Beatslot Admin | ${title}`}</title>
      </Head>
      <main className="min-h-screen" style={{ color: "var(--bs-text)" }}>
        <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-6 p-4 md:grid-cols-[1.1fr_0.9fr] md:p-8">
          <Paper
            radius="lg"
            className="bs-surface"
            style={{
              position: "relative",
              overflow: "hidden",
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at 20% 12%, rgba(186,0,0,0.2), transparent 36%), radial-gradient(circle at 90% 88%, rgba(186,0,0,0.14), transparent 33%)",
                pointerEvents: "none",
              }}
            />

            <Group justify="space-between" style={{ position: "relative", zIndex: 1 }}>
              <Badge color="brand" size="lg" variant="filled">
                Beatslot Admin
              </Badge>
              <Button
                variant="default"
                onClick={() => setColorScheme(computedColorScheme === "dark" ? "light" : "dark")}
              >
                {computedColorScheme === "dark" ? "Light" : "Dark"}
              </Button>
            </Group>

            <div style={{ position: "relative", zIndex: 1 }}>
              <Text fz="3rem" fw={900} lh={1.02} style={{ fontFamily: "Aeonik, sans-serif", maxWidth: 560 }}>
                Run Beatslot with clarity.
              </Text>
              <Text mt="md" c="dimmed" maw={520}>
                Track growth, monitor engagement, and manage users with one streamlined control center.
              </Text>
            </div>

            <Group style={{ position: "relative", zIndex: 1 }}>
              <Paper p="md" radius="md" className="bs-surface" style={{ minWidth: 160 }}>
                <Text c="dimmed" fz="xs" tt="uppercase" fw={700}>
                  User Data
                </Text>
                <Text fw={800} fz="lg" mt={4}>
                  Live Sync
                </Text>
              </Paper>
              <Paper p="md" radius="md" className="bs-surface" style={{ minWidth: 160 }}>
                <Text c="dimmed" fz="xs" tt="uppercase" fw={700}>
                  Auth
                </Text>
                <Text fw={800} fz="lg" mt={4}>
                  Token Secured
                </Text>
              </Paper>
            </Group>
          </Paper>

          <div className="flex items-center justify-center px-2 py-8 md:px-6">{children}</div>
        </div>
      </main>
    </>
  );
};

export default AuthLayout;
