"use server";

import { cookies } from "next/headers";
import { clearSession, getToken } from "./sessions";

export async function apiClient(endpoint: string, options: RequestInit) {
  const url = process.env.API_BASE_URL || "https://dev.aquatracker.tech/api";
  const res = await fetch(`${url}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const rawText = await res.text();
    let errorData: { error?: string } = {};
    try {
      errorData = JSON.parse(rawText);
    } catch {
      /* not json */
    }
    throw new Error(
      `[${res.status}] ${res.url} → ${errorData.error || rawText || "API request failed"}`,
    );
  }

  return res.json();
}

export async function registerUser(data: {
  login_name: string;
  display_name: string;
  password: string;
  role: string;
  hasAccepted: boolean;
}) {
  try {
    const response = await apiClient(`/auth/register/${data.role}`, {
      method: "POST",
      body: JSON.stringify({
        login_name: data.login_name,
        display_name: data.display_name,
        password: data.password,
        hasAccepted: data.hasAccepted,
      }),
    });

    const cookieStore = await cookies();
    cookieStore.set("session", response.token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    cookieStore.set("client", response.token, {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
    });
    return response.user;
  } catch (error) {
    console.error("Registration error:", error);
    throw error;
  }
}

export async function loginUser(login_name: string, password: string) {
  try {
    const url = process.env.API_BASE_URL || "https://dev.aquatracker.tech/api";

    const res = await fetch(`${url}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ login_name, password }),
    });

    const rawText = await res.text();
    let data: Record<string, unknown> = {};
    try {
      data = JSON.parse(rawText);
    } catch { /* not json */ }

    if (res.status === 403 && data.requiresAcceptance) {
      return {
        requiresAcceptance: true as const,
        pendingToken: data.pendingToken as string,
      };
    }

    if (!res.ok) {
      const msg = (data.message as string) || (data.error as string) || "API request failed";
      throw new Error(`[${res.status}] ${msg}`);
    }

    const cookieStore = await cookies();
    cookieStore.set("session", data.token as string, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });
    cookieStore.set("client", data.token as string, {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
    });

    return data.user as Record<string, unknown>;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

export async function acceptPrivacy(pendingToken: string) {
  const response = await apiClient("/auth/accept-privacy", {
    method: "POST",
    body: JSON.stringify({ pendingToken }),
  });

  const cookieStore = await cookies();
  cookieStore.set("session", response.token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  cookieStore.set("client", response.token, {
    httpOnly: false,
    secure: false,
    sameSite: "lax",
  });

  return response.user;
}

export async function logoutUser() {
  try {
    await clearSession();
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
}

export async function loginAction(formData: FormData) {
  const data = {
    login_name: formData.get("loginName") as string,
    password: formData.get("password") as string,
  };

  return await loginUser(data.login_name, data.password);
}

export async function getCurrentUser() {
  try {
    return await apiClient("/auth/profile", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await getToken()}`,
      },
    });
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}
