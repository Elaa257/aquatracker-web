/* eslint-disable @typescript-eslint/no-unused-vars */
import { ChildProfile, ProfileType } from "@/types/dto/UserProfile";
import { TrainingGroup, CheckList } from "@/types/dto/TrainingGroup";
import { PerformanceData, Training } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/api/client";
import { GroupsApi } from "./types";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export const groups: GroupsApi = {
  async getAll(): Promise<TrainingGroup[]> {
    return apiFetch("/groups", { method: "GET", headers: await authHeader() });
  },

  async create(data): Promise<TrainingGroup> {
    const profile = await apiFetch<ProfileType>("/auth/profile", {
      method: "GET",
      headers: await authHeader(),
    });
    return apiFetch("/groups", {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({ trainer_id: profile.userId, name: data.name }),
    });
  },

  async get(groupId): Promise<TrainingGroup> {
    return apiFetch(`/groups/${groupId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async update(groupId, data): Promise<TrainingGroup> {
    const profile = await apiFetch<ProfileType>("/auth/profile", {
      method: "GET",
      headers: await authHeader(),
    });
    await apiFetch(`/groups/${groupId}`, {
      method: "PUT",
      headers: await authHeader(),
      body: JSON.stringify({ trainer_id: profile.userId, name: data.name }),
    });
    return apiFetch(`/groups/${groupId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async delete(groupId): Promise<void> {
    return apiFetch(`/groups/${groupId}`, {
      method: "DELETE",
      headers: await authHeader(),
    });
  },

  async getMembers(groupId): Promise<ChildProfile[]> {
    return apiFetch(`/groups/${groupId}/members`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async addMember(groupId, userId): Promise<void> {
    return apiFetch(`/groups/${groupId}/members`, {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({ user_id: userId }),
    });
  },

  async removeMember(groupId, userId): Promise<void> {
    return apiFetch(`/groups/${groupId}/members/${userId}`, {
      method: "DELETE",
      headers: await authHeader(),
    });
  },

  async getTrainings(_groupId): Promise<Training[]> {
    throw new Error("Not implemented: no backend endpoint");
  },

  async getChecklists(_groupId): Promise<CheckList[]> {
    throw new Error("Not implemented: no backend endpoint");
  },

  async getPerformances(groupId): Promise<PerformanceData[]> {
    return apiFetch(`/groups/${groupId}/performances`, {
      method: "GET",
      headers: await authHeader(),
    });
  },
};
