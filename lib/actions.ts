"use server";

import { cookies } from "next/headers";
import { clearSession, getToken } from "./sessions";
import { revalidatePath } from "next/cache";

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
    console.log(
      "[LOGIN] attempting login for:",
      login_name,
      "| API_BASE_URL:",
      process.env.API_BASE_URL || "https://dev.aquatracker.tech/api",
    );
    const response = await apiClient("/auth/login", {
      method: "POST",
      body: JSON.stringify({ login_name, password }),
    });
    console.log("[LOGIN] response:", JSON.stringify(response, null, 2));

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

export async function loginAction(formData: FormData) {
  const data = {
    login_name: formData.get("loginName") as string,
    password: formData.get("password") as string,
  };

  return await loginUser(data.login_name, data.password);
}

export async function createClub(name: string, email: string, phone: string) {
  try {
    const res = await apiClient("/clubs", {
      method: "POST",
      body: JSON.stringify({ name, email, phone }),
      headers: {
        Authorization: `Bearer ${await getToken()}`,
      },
    });

    revalidatePath("/profile");
    return res;
  } catch (error) {
    console.error("Create club error:", error);
    throw error;
  }
}

export async function getClubs() {
  try {
    return await apiClient("/clubs", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await getToken()}`,
      },
    });
  } catch (error) {
    console.error("Get clubs error:", error);
    throw error;
  }
}

export async function joinClub(clubId: number) {
  try {
    return await apiClient(`/clubs/join`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${await getToken()}`,
      },
      body: JSON.stringify({ clubId }),
    });
  } catch (error) {
    console.error("Join club error:", error);
    throw error;
  }
}

export async function editClub(
  clubId: number,
  name: string,
  email: string,
  phone: string,
) {
  try {
    const res = await apiClient(`/clubs/${clubId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${await getToken()}`,
      },
      body: JSON.stringify({ name, email, phone }),
    });
    revalidatePath("/profile");
    return res;
  } catch (error) {
    console.error("Edit club error:", error);
    throw error;
  }
}

export async function createGroup(name: string, times: string) {
  try {
    const res = await apiClient("/groups", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${await getToken()}`,
      },
      body: JSON.stringify({ name, times }),
    });
    revalidatePath("/profile");
    return res;
  } catch (error) {
    console.error("Create group error:", error);
    throw error;
  }
}

export async function editGroup(groupId: number, name: string, times: string) {
  try {
    const res = await apiClient(`/groups/${groupId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${await getToken()}`,
      },
      body: JSON.stringify({ name, times }),
    });
    revalidatePath("/profile");
    return res;
  } catch (error) {
    console.error("Edit group error:", error);
    throw error;
  }
}

export async function getCurrentUser() {
  const token = await getToken();
  try {
    return await apiClient("/profile", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}

export async function createChild(
  login_name: string,
  display_name: string,
  password: string,
) {
  const token = await getToken();
  try {
    const res = await apiClient("/users/children", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ login_name, display_name, password }),
    });
    revalidatePath("/profile");
    return res;
  } catch (error) {
    console.error("Create child error:", error);
    throw error;
  }
}
