import { ChildProfile, Role } from "@/types/dto/UserProfile";
import { CheckList, TrainingGroup } from "@/types/dto/TrainingGroup";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";
import { mapChecklist } from "@/services/checklists";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

type RawGroup = {
  group_id: number;
  name: string;
  times?: string | null;
  trainerId?: number | null;
};

type RawUser = {
  user_id: number;
  login_name: string;
  display_name: string;
  image_path?: string | null;
  role?: string | null;
  club_id?: number | null;
};

type RawChecklist = {
  check_list_id: number;
  group_id: number;
  name: string;
  elements?: {
    check_list_element_id: number;
    check_list_id: number;
    text: string;
  }[];
};

function mapGroup(raw: RawGroup): TrainingGroup {
  return {
    group_id: raw.group_id,
    name: raw.name,
    times: raw.times ?? "",
    trainer: undefined as never,
    check_list: [],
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

export async function getAll(): Promise<TrainingGroup[]> {
  const raw = await apiFetch<RawGroup[]>("/groups", {
    method: "GET",
    headers: await authHeader(),
  });
  return raw.map(mapGroup);
}

export async function create(data: {
  name: string;
  times: string;
  trainer_id: number;
}): Promise<TrainingGroup> {
  const raw = await apiFetch<RawGroup>("/groups", {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({
      name: data.name,
      times: data.times,
      trainer_id: data.trainer_id,
    }),
  });
  return mapGroup(raw);
}

export async function get(id: number): Promise<TrainingGroup> {
  const raw = await apiFetch<RawGroup>(`/groups/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
  return mapGroup(raw);
}

export async function update(
  id: number,
  data: { name: string; times: string },
): Promise<TrainingGroup> {
  await apiFetch(`/groups/${id}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify({ name: data.name, times: data.times }),
  });
  const raw = await apiFetch<RawGroup>(`/groups/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
  return mapGroup(raw);
}

export async function remove(id: number): Promise<void> {
  return apiFetch(`/groups/${id}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
}

export async function getMembers(id: number): Promise<ChildProfile[]> {
  const raw = await apiFetch<RawUser[]>(`/groups/${id}/members`, {
    method: "GET",
    headers: await authHeader(),
  });
  return raw.map(mapMember);
}

export async function addMember(
  groupId: number,
  userId: number,
): Promise<void> {
  return apiFetch(`/groups/${groupId}/members`, {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({ user_id: userId }),
  });
}

export async function removeMember(
  groupId: number,
  userId: number,
): Promise<void> {
  return apiFetch(`/groups/${groupId}/members/${userId}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
}

export async function getPerformances(id: number): Promise<PerformanceData[]> {
  return apiFetch(`/groups/${id}/performances`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function getChecklists(groupId: number): Promise<CheckList[]> {
  const raw = await apiFetch<RawChecklist[]>(`/groups/${groupId}/checklists`, {
    method: "GET",
    headers: await authHeader(),
  });
  return raw.map(mapChecklist);
}

export async function createChecklist(
  groupId: number,
  data: { name: string },
): Promise<{ checklistId: number }> {
  return apiFetch(`/groups/${groupId}/checklists`, {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({ name: data.name }),
  });
}
