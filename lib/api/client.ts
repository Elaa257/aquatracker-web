import { getToken } from "@/lib/sessions";

export async function apiClient(endpoint: string, options: RequestInit = {}) {
  const url = process.env.API_BASE_URL || "https://dev.aquatracker.tech/api";
  const res = await fetch(`${url}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || "API request failed");
  }

  return res.json();
}

export async function authApiClient(
  endpoint: string,
  options: RequestInit = {},
) {
  const token = await getToken();
  return apiClient(endpoint, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
}
