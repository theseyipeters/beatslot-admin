export interface AdminMetric {
  label: string;
  value: string;
  delta: string;
}

export interface AdminRecentUser {
  id: string;
  name: string;
  email: string;
  plan: string;
  status: string;
  createdAt: string;
}

export interface OverviewResponse {
  metrics: AdminMetric[];
  recentUsers: AdminRecentUser[];
  serviceHealth: {
    apiUptime: number;
    queueThroughput: number;
    paymentProcessor: number;
  };
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  location: string;
  joinedAt: string;
  plan: string;
  status: string;
}

export interface UsersResponse {
  page: number;
  limit: number;
  total: number;
  users: AdminUser[];
}

export interface LoginResponse {
  token: string;
  expiresAt: number;
  admin: {
    email: string;
  };
}
