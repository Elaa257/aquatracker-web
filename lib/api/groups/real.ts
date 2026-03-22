/* eslint-disable @typescript-eslint/no-unused-vars */
import { ChildProfile } from "@/types/dto/UserProfile";
import { TrainingGroup, CheckList } from "@/types/dto/TrainingGroup";
import { PerformanceData, Training } from "@/types/dto/PerformanceData";
import { apiClient } from "@/lib/actions";
import { getToken } from "@/lib/sessions";
import { GroupsApi } from "./types";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export const groups: GroupsApi = {
  async getAll(): Promise<TrainingGroup[]> {
    return await apiClient("/groups", {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async create(_data): Promise<TrainingGroup> {
    throw new Error("Not implemented");
  },

  async get(groupId): Promise<TrainingGroup> {
    return await apiClient(`/groups/${groupId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async update(_groupId, _data): Promise<TrainingGroup> {
    throw new Error("Not implemented");
  },

  async delete(_groupId): Promise<void> {
    throw new Error("Not implemented");
  },

  async getMembers(groupId): Promise<ChildProfile[]> {
    return await apiClient(`/groups/${groupId}/members`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async addMember(groupId, userId): Promise<void> {
    await apiClient(`/groups/${groupId}/members`, {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({ userId }),
    });
  },

  async removeMember(groupId, userId): Promise<void> {
    await apiClient(`/groups/${groupId}/members/${userId}`, {
      method: "DELETE",
      headers: await authHeader(),
    });
  },

  async getTrainings(_groupId): Promise<Training[]> {
    throw new Error("Not implemented");
  },

  async getChecklists(_groupId): Promise<CheckList[]> {
    throw new Error("Not implemented");
  },

  async getPerformances(groupId): Promise<PerformanceData[]> {
    return await apiClient(`/groups/${groupId}/performances`, {
      method: "GET",
      headers: await authHeader(),
    });
  },
};
