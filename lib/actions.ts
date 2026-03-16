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
    const errorData = await res.json();
    throw new Error(errorData.error || "API request failed");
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
      body: JSON.stringify(data),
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
    const response = await apiClient("/auth/login", {
      method: "POST",
      body: JSON.stringify({ login_name, password }),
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
    console.error("Login error:", error);
    throw error;
  }
}

export async function logoutUser() {
  try {
    await clearSession();
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
}

export async function registerAction(formData: FormData, role: string) {
  const data = {
    login_name: formData.get("loginName") as string,
    display_name: formData.get("displayName") as string,
    password: formData.get("password") as string,
    role: role,
  };

  return await registerUser(data);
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
