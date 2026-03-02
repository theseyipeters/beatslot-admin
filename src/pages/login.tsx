import AuthLayout from "@/layouts/AuthLayout";
import { isAuthenticated, setAuthSession } from "@/hooks/auth";
import { adminApi } from "@/lib/api";
import { Alert, Button, Paper, PasswordInput, Stack, Text, TextInput } from "@mantine/core";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/router";

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/dashboard");
    }
  }, [router]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Enter your email and password to continue.");
      return;
    }

    setLoading(true);

    try {
      const response = await adminApi.login(email, password);
      setAuthSession(response.token, response.admin.email);
      router.push("/dashboard");
    } catch (requestError: unknown) {
      setError(requestError instanceof Error ? requestError.message : "Unable to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Login">
      <Paper
        withBorder
        radius="md"
        p="xl"
        w="100%"
        maw={440}
        style={{ background: "var(--bs-surface)", borderColor: "var(--bs-border)" }}
      >
        <form onSubmit={onSubmit}>
          <Stack>
            <div>
              <Text size="xl" fw={700} style={{ fontFamily: "Aeonik, sans-serif" }}>
                Sign in
              </Text>
              <Text size="sm" c="dimmed" mt={4}>
                Use your admin credentials to continue.
              </Text>
            </div>

            {error ? (
              <Alert variant="light" color="red" title="Unable to sign in">
                {error}
              </Alert>
            ) : null}

            <TextInput
              label="Email"
              placeholder="admin@beatslot.com"
              value={email}
              onChange={(event) => setEmail(event.currentTarget.value)}
              required
            />
            <PasswordInput
              label="Password"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.currentTarget.value)}
              required
            />

            <Button type="submit" color="brand" radius="md" fullWidth loading={loading}>
              Login
            </Button>

            <Text size="xs" c="dimmed">
              Use ADMIN_EMAIL and ADMIN_PASSWORD from your backend env configuration.
            </Text>
          </Stack>
        </form>
      </Paper>
    </AuthLayout>
  );
};

export default LoginPage;
