const AUTH_KEY = "beatslot-admin-token";
const ADMIN_EMAIL_KEY = "beatslot-admin-email";

export const isBrowser = () => typeof window !== "undefined";

export const getAuthToken = (): string | null => {
  if (!isBrowser()) return null;
  return window.localStorage.getItem(AUTH_KEY);
};

export const isAuthenticated = () => {
  return Boolean(getAuthToken());
};

export const setAuthSession = (token: string, email: string) => {
  if (!isBrowser()) return;
  window.localStorage.setItem(AUTH_KEY, token);
  window.localStorage.setItem(ADMIN_EMAIL_KEY, email);
};

export const getAdminEmail = (): string | null => {
  if (!isBrowser()) return null;
  return window.localStorage.getItem(ADMIN_EMAIL_KEY);
};

export const clearAuthSession = () => {
  if (!isBrowser()) return;
  window.localStorage.removeItem(AUTH_KEY);
  window.localStorage.removeItem(ADMIN_EMAIL_KEY);
};
