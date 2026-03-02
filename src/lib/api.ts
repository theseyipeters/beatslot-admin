import { getAuthToken } from "@/hooks/auth";
import { LoginResponse, OverviewResponse, UsersResponse } from "@/lib/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5001";

interface RequestOptions extends RequestInit {
  auth?: boolean;
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  headers.set("Content-Type", "application/json");

  if (options.auth) {
    const token = getAuthToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const payload = (await response.json().catch(() => ({}))) as { message?: string };

  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }

  return payload as T;
}

export const adminApi = {
  login: (email: string, password: string) =>
    request<LoginResponse>("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  getOverview: () =>
    request<OverviewResponse>("/api/admin/overview", {
      method: "GET",
      auth: true,
    }),

  getUsers: (search?: string, page = 1, limit = 20) =>
    request<UsersResponse>(
      `/api/admin/users?search=${encodeURIComponent(search || "")}&page=${page}&limit=${limit}`,
      {
        method: "GET",
        auth: true,
      },
    ),
};
