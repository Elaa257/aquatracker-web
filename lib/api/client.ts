import { apiFetch } from "@/lib/client";
import { getToken } from "@/lib/sessions";

/** Authenticated fetch — attaches the session token and returns parsed JSON */
export async function authApiClient<T = unknown>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = await getToken();
  return apiFetch<T>(endpoint, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.headers ?? {}),
    },
  });
}
