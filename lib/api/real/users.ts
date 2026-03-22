/* eslint-disable @typescript-eslint/no-unused-vars */
import { ChildProfile, ProfileType } from "@/types/dto/UserProfile";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { apiClient } from "@/lib/actions";
import { getToken } from "@/lib/sessions";
import { UsersApi } from "../types";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export const users: UsersApi = {
  async getAll(): Promise<ProfileType[]> {
    return await apiClient("/users", {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async get(userId): Promise<ProfileType> {
    return await apiClient(`/users/${userId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async create(data): Promise<ProfileType> {
    throw new Error("Not implemented");
  },

  async update(
    _userId,
    _data,
    _currentPassword,
  ): Promise<ProfileType | undefined> {
    throw new Error("Not implemented");
  },

  async delete(_userId): Promise<boolean> {
    throw new Error("Not implemented");
  },

  async getChildren(userId): Promise<ChildProfile[]> {
    return await apiClient(`/users/${userId}/children`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async createChild(_parentId, _data): Promise<ChildProfile> {
    throw new Error("Not implemented");
  },

  async getPerformances(userId): Promise<PerformanceData[]> {
    return await apiClient(`/users/${userId}/performances`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async getChildrenPerformances(userId): Promise<PerformanceData[]> {
    return await apiClient(`/users/${userId}/children/performances`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async uploadProfileImage(_file): Promise<string> {
    throw new Error("Not implemented");
  },
};
