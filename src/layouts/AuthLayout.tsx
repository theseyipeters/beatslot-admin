import { Button, useComputedColorScheme, useMantineColorScheme } from "@mantine/core";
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
      <main className="min-h-screen" style={{ background: "var(--bs-bg)", color: "var(--bs-text)" }}>
        <div className="absolute right-6 top-6 z-20">
          <Button
            variant="default"
            onClick={() => setColorScheme(computedColorScheme === "dark" ? "light" : "dark")}
          >
            {computedColorScheme === "dark" ? "Light mode" : "Dark mode"}
          </Button>
        </div>
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col md:flex-row">
          <section
            className="relative flex flex-1 items-center justify-center border-b p-8 md:border-b-0 md:border-r"
            style={{ borderColor: "var(--bs-border)" }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(186,0,0,0.22),transparent_55%)]" />
            <div className="relative z-10 max-w-sm">
              <p className="mb-3 text-xs uppercase tracking-[0.26em] text-[#BA0000]">Beatslot</p>
              <h1 className="mb-4 text-4xl font-bold leading-tight">Admin Dashboard</h1>
              <p className="text-sm" style={{ color: "var(--bs-muted)" }}>
                Control users, monitor platform metrics, and manage operations from one secure workspace.
              </p>
            </div>
          </section>
          <section className="flex flex-1 items-center justify-center p-8">{children}</section>
        </div>
      </main>
    </>
  );
};

export default AuthLayout;
