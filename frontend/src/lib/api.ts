/* Simple API client for auth endpoints */

const DEFAULT_API_URL = "http://localhost:8081";
const BASE_URL = (import.meta as any)?.env?.VITE_API_URL || DEFAULT_API_URL;

export type SignUpRequest = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string; // STUDENT | TEACHER | AMBASSADOR
};

export type LoginRequest = {
  email: string;
  password: string;
};

async function request<T>(path: string, options: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || `Request failed: ${res.status}`);
  }
  // auth-service returns token as plain string by default for /auth endpoints
  const text = await res.text();
  return text as unknown as T;
}

export const api = {
  signup: (payload: SignUpRequest) =>
    request<string>("/auth/signup", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload: LoginRequest) =>
    request<string>("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
};

export async function fetchUserProfile(userServiceUrl: string, email: string) {
  const res = await fetch(`${userServiceUrl}/users?email=${encodeURIComponent(email)}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export function decodeJwtPayload<T = any>(token: string): T | null {
  try {
    const payloadPart = token.split(".")[1];
    const json = atob(payloadPart.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json);
  } catch {
    return null;
  }
}
