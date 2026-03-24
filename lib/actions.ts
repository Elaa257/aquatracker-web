"use server";

import { cookies } from "next/headers";
import { clearSession } from "./sessions";
import { api } from "@/lib/api";
import type { ProfileType } from "@/types/dto/UserProfile";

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

export async function getCurrentUser() {
  return api.getCurrentUser();
}

export async function getCurrentUserProfile() {
  return api.getCurrentUserProfile();
}

export async function updateProfile(
  profile: ProfileType,
  currentPassword?: string,
) {
  return api.updateProfile(profile, currentPassword);
}

export async function uploadProfileImage(file: File) {
  return api.uploadProfileImage(file);
}

export async function deleteProfile(userId: number) {
  return api.deleteProfile(userId);
}

export async function getPosts(
  scope: import("@/lib/api/types").PostScope,
  id?: number,
) {
  return api.getPosts(scope, id);
}

export async function getReportedPosts() {
  return api.getReportedPosts();
}

export async function reportPost(postId: number) {
  return api.reportPost(postId);
}

export async function createPost(
  scope: import("@/lib/api/types").PostScope,
  data: import("@/lib/api/types").CreatePostData,
  id?: number,
) {
  return api.createPost(scope, data, id);
}
