/* eslint-disable @typescript-eslint/no-unused-vars */
import { ChildProfile, Role } from "@/types/dto/UserProfile";
import { TrainingGroup, CheckList } from "@/types/dto/TrainingGroup";
import { PerformanceData, Training } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/api/client";
import { GroupsApi } from "./types";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

type RawGroup = {
  group_id: number;
  name: string;
  times?: string | null;
  trainer_id?: number | null;
};

type RawUser = {
  user_id: number;
  login_name: string;
  display_name: string;
  image_path?: string | null;
  role?: string | null;
  club_id?: number | null;
};

function mapGroup(raw: RawGroup): TrainingGroup {
  return {
    id: raw.group_id,
    name: raw.name,
    times: raw.times ?? "",
    trainer: undefined as never,
    checkList: [],
    members: [],
  };
}

function mapMember(raw: RawUser): ChildProfile {
  return {
    userId: raw.user_id,
    loginName: raw.login_name,
    displayName: raw.display_name,
    imagePath: raw.image_path ?? undefined,
    role: Role.child,
    groups: [],
    trainingData: [],
    competitionData: [],
    trainingGoals: [],
  };
}

export const groups: GroupsApi = {
  async getAll(): Promise<TrainingGroup[]> {
    const raw = await apiFetch<RawGroup[]>("/groups", {
      method: "GET",
      headers: await authHeader(),
    });
    return raw.map(mapGroup);
  },

  async create(data): Promise<TrainingGroup> {
    const { user } = await apiFetch<{ user: { userId: number } }>(
      "/auth/profile",
      { method: "GET", headers: await authHeader() },
    );
    const raw = await apiFetch<RawGroup>("/groups", {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({ trainer_id: user.userId, name: data.name }),
    });
    return mapGroup(raw);
  },

  async get(groupId): Promise<TrainingGroup> {
    const raw = await apiFetch<RawGroup>(`/groups/${groupId}`, {
      method: "GET",
      headers: await authHeader(),
    });
    return mapGroup(raw);
  },

  async update(groupId, data): Promise<TrainingGroup> {
    const { user } = await apiFetch<{ user: { userId: number } }>(
      "/auth/profile",
      { method: "GET", headers: await authHeader() },
    );
    await apiFetch(`/groups/${groupId}`, {
      method: "PUT",
      headers: await authHeader(),
      body: JSON.stringify({ trainer_id: user.userId, name: data.name }),
    });
    const raw = await apiFetch<RawGroup>(`/groups/${groupId}`, {
      method: "GET",
      headers: await authHeader(),
    });
    return mapGroup(raw);
  },

  async delete(groupId): Promise<void> {
    return apiFetch(`/groups/${groupId}`, {
      method: "DELETE",
      headers: await authHeader(),
    });
  },

  async getMembers(groupId): Promise<ChildProfile[]> {
    const raw = await apiFetch<RawUser[]>(`/groups/${groupId}/members`, {
      method: "GET",
      headers: await authHeader(),
    });
    return raw.map(mapMember);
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
