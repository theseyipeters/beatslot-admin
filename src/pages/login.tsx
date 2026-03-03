import AuthLayout from "@/layouts/AuthLayout";
import { isAuthenticated, setAuthSession } from "@/hooks/auth";
import { adminApi } from "@/lib/api";
import {
  Alert,
  Badge,
  Button,
  Group,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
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
        radius="lg"
        p="xl"
        w="100%"
        maw={460}
        className="bs-surface"
        style={{ position: "relative", overflow: "hidden" }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(160deg, rgba(186,0,0,0.09), transparent 44%)",
            pointerEvents: "none",
          }}
        />
        <form onSubmit={onSubmit} style={{ position: "relative" }}>
          <Stack gap="md">
            <div>
              <Badge color="brand" variant="light" mb={10}>
                Secure Sign In
              </Badge>
              <Text size="2rem" fw={900} style={{ fontFamily: "Aeonik, sans-serif", lineHeight: 1.05 }}>
                Welcome back
              </Text>
              <Text size="sm" c="dimmed" mt={6}>
                Sign in to access admin insights, user activity, and platform operations.
              </Text>
            </div>

            {error ? (
              <Alert variant="light" color="red" title="Unable to sign in">
                {error}
              </Alert>
            ) : null}

            <TextInput
              label="Admin Email"
              placeholder="admin@beatslot.com"
              value={email}
              onChange={(event) => setEmail(event.currentTarget.value)}
              required
              size="md"
            />
            <PasswordInput
              label="Password"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.currentTarget.value)}
              required
              size="md"
            />

            <Button type="submit" color="brand" radius="md" fullWidth loading={loading} size="md">
              Login to Dashboard
            </Button>

            <Group justify="space-between" gap="xs">
              <Text size="xs" c="dimmed">
                Powered by Beatslot Server API
              </Text>
              <Text size="xs" c="dimmed">
                Env: ADMIN_EMAIL / ADMIN_PASSWORD
              </Text>
            </Group>
          </Stack>
        </form>
      </Paper>
    </AuthLayout>
  );
};

export default LoginPage;
