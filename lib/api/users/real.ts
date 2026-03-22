/* eslint-disable @typescript-eslint/no-unused-vars */
import { ChildProfile, ProfileType } from "@/types/dto/UserProfile";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/api/client";
import { UsersApi } from "./types";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export const users: UsersApi = {
  async getAll(): Promise<ProfileType[]> {
    return apiFetch("/users", { method: "GET", headers: await authHeader() });
  },

  async get(userId): Promise<ProfileType> {
    return apiFetch(`/users/${userId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async create(data): Promise<ProfileType> {
    await apiFetch("/users", {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({
        login_name: data.loginName,
        display_name: data.displayName,
        password: data.password,
        role: data.role,
      }),
    });
    const all = await apiFetch<ProfileType[]>("/users", {
      method: "GET",
      headers: await authHeader(),
    });
    const created = all.find((u) => u.loginName === data.loginName);
    if (!created) throw new Error("User created but could not be retrieved");
    return created;
  },

  async update(
    userId,
    data,
    _currentPassword,
  ): Promise<ProfileType | undefined> {
    const body = data as ProfileType & {
      password?: string;
      profileImg?: string;
    };
    await apiFetch(`/users/${userId}`, {
      method: "PUT",
      headers: await authHeader(),
      body: JSON.stringify({
        login_name: data.loginName,
        display_name: data.displayName,
        image_path: body.profileImg ?? data.imagePath,
        role: data.role,
        club_id: data.club?.id,
        hasAccepted: true,
        ...(body.password ? { password: body.password } : {}),
      }),
    });
    return apiFetch(`/users/${userId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async delete(userId): Promise<boolean> {
    await apiFetch(`/users/${userId}`, {
      method: "DELETE",
      headers: await authHeader(),
    });
    return true;
  },

  async getChildren(userId): Promise<ChildProfile[]> {
    return apiFetch(`/users/${userId}/children`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async createChild(parentId, data): Promise<ChildProfile> {
    await apiFetch(`/users/${parentId}/children`, {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({
        login_name: data.loginName,
        display_name: data.displayName,
        password: data.password,
      }),
    });
    const children = await apiFetch<ChildProfile[]>(
      `/users/${parentId}/children`,
      { method: "GET", headers: await authHeader() },
    );
    const created = children.find((c) => c.loginName === data.loginName);
    if (!created) throw new Error("Child created but could not be retrieved");
    return created;
  },

  async getPerformances(userId): Promise<PerformanceData[]> {
    return apiFetch(`/users/${userId}/performances`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async getChildrenPerformances(userId): Promise<PerformanceData[]> {
    return apiFetch(`/users/${userId}/children/performances`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async uploadProfileImage(_file): Promise<string> {
    throw new Error("Not implemented: no backend endpoint for image upload");
  },
};
