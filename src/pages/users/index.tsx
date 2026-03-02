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
          <Text fz="1.8rem" fw={800} style={{ fontFamily: "Aeonik, sans-serif" }}>
            User Management
          </Text>
          <Text c="#b8b8b8">View and track user signups, locations, and account status.</Text>
        </div>
      </Group>

      <PageSection title="All Users" subtitle="Search by user ID, name, or email.">
        {error ? (
          <Text c="#ff6b6b" mb="md">
            {error}
          </Text>
        ) : null}

        <TextInput
          placeholder="Search users..."
          value={search}
          onChange={(event) => setSearch(event.currentTarget.value)}
          mb="md"
        />
        <Table withTableBorder withColumnBorders highlightOnHover horizontalSpacing="md" verticalSpacing="sm">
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
                <Table.Td>{user.id}</Table.Td>
                <Table.Td>{user.name}</Table.Td>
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
