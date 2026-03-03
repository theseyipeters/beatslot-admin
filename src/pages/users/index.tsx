import DashboardLayout from "@/layouts/DashboardLayout";
import PageSection from "@/components/PageSection";
import { clearAuthSession, isAuthenticated } from "@/hooks/auth";
import { adminApi } from "@/lib/api";
import { AdminUser } from "@/lib/types";
import { Badge, Group, Table, Text, TextInput } from "@mantine/core";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const UsersPage = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated()) return void router.replace("/login");

    const timeout = setTimeout(() => {
      setError("");
      adminApi
        .getUsers(search, 1, 50)
        .then((response) => setUsers(response.users))
        .catch((requestError: unknown) => {
          const message = requestError instanceof Error ? requestError.message : "Failed to load users";
          setError(message);
          if (message.toLowerCase().includes("unauthorized")) {
            clearAuthSession();
            router.replace("/login");
          }
        });
    }, 250);

    return () => clearTimeout(timeout);
  }, [router, search]);

  return (
    <DashboardLayout title="Users">
      <Group justify="space-between" mb="lg">
        <div>
          <Text fz="2rem" fw={900} style={{ fontFamily: "Aeonik, sans-serif", lineHeight: 1.08 }}>
            User Management
          </Text>
          <Text c="dimmed" mt={4}>
            Search, inspect, and monitor user records captured from your platform.
          </Text>
        </div>
        <Badge color="brand" variant="light" size="lg">
          {users.length} users
        </Badge>
      </Group>

      <PageSection
        title="All Users"
        subtitle="Search by user ID, name, email, or location."
        rightSlot={
          <TextInput
            placeholder="Search users..."
            value={search}
            onChange={(event) => setSearch(event.currentTarget.value)}
            maw={280}
          />
        }
      >
        {error ? (
          <Text c="red" mb="md">
            {error}
          </Text>
        ) : null}

        <Table withTableBorder highlightOnHover horizontalSpacing="md" verticalSpacing="sm" striped>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>User ID</Table.Th>
              <Table.Th>Name</Table.Th>
              <Table.Th>Email</Table.Th>
              <Table.Th>Location</Table.Th>
              <Table.Th>Status</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {users.map((user) => (
              <Table.Tr key={user.id}>
                <Table.Td c="dimmed">{user.id.slice(-8)}</Table.Td>
                <Table.Td fw={700}>{user.name}</Table.Td>
                <Table.Td>{user.email}</Table.Td>
                <Table.Td>{user.location || user.plan}</Table.Td>
                <Table.Td>
                  <Badge color={user.status === "Active" ? "green" : "orange"} variant="light">
                    {user.status}
                  </Badge>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </PageSection>
    </DashboardLayout>
  );
};

export default UsersPage;
