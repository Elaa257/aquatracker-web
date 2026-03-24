// src/lib/client.ts

const API_BASE_URL =
  process.env.API_BASE_URL || "https://dev.aquatracker.tech/api";

export async function apiFetch<T = unknown>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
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
  } catch (e) {
    console.error(e);
    return undefined as T;
  }
}
