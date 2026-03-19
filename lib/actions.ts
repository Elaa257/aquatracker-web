"use server";

import { cookies } from "next/headers";
import { clearSession } from "./sessions";
import { api } from "@/lib/api";
import type { RegisterInput } from "@/lib/api";
import type { ProfileType } from "@/types/dto/UserProfile";

async function setSessionCookies(token: string) {
  const cookieStore = await cookies();
  cookieStore.set("session", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  cookieStore.set("client", token, {
    httpOnly: false,
    secure: false,
    sameSite: "lax",
  });
}

export async function registerUser(data: RegisterInput) {
  try {
    const { token, user } = await api.register(data);
    await setSessionCookies(token);
    return user;
  } catch (error) {
    console.error("Registration error:", error);
    throw error;
  }
}

export async function loginUser(login_name: string, password: string) {
  try {
    const { token, user } = await api.login(login_name, password);
    await setSessionCookies(token);
    return user;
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
