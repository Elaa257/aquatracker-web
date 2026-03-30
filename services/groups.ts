import { ChildProfile, Role } from "@/types/dto/UserProfile";
import { CheckList, GroupTime, TrainingGroup } from "@/types/dto/TrainingGroup";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";
import { mapChecklist } from "@/services/checklists";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

type RawGroup = {
  group_id?: number;
  groupId?: number;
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

type RawGroupTime = {
  group_time_id: number;
  group_id: number;
  weekday: string;
  start_time: string;
  end_time: string;
  location: string;
};

function mapGroup(raw: RawGroup): TrainingGroup {
  return {
    group_id: raw.group_id ?? raw.groupId ?? 0,
    name: raw.name,
    times: raw.times ?? "",
    trainer: undefined as never,
    check_list: [],
    members: [],
  };
}

function mapGroupTime(raw: RawGroupTime): GroupTime {
  return {
    group_time_id: raw.group_time_id,
    group_id: raw.group_id,
    weekday: raw.weekday,
    start_time: raw.start_time,
    end_time: raw.end_time,
    location: raw.location,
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
  const headers = await authHeader();
  const [raw, rawTimes, checklists, rawMembers] = await Promise.all([
    apiFetch<RawGroup>(`/groups/${id}`, { method: "GET", headers }),
    apiFetch<RawGroupTime[]>(`/groups/${id}/times`, {
      method: "GET",
      headers,
    }).catch(() => [] as RawGroupTime[]),
    getChecklists(id).catch(() => [] as CheckList[]),
    apiFetch<RawUser[]>(`/groups/${id}/members`, {
      method: "GET",
      headers,
    }).catch(() => [] as RawUser[]),
  ]);
  const group = mapGroup(raw);
  group.group_times = rawTimes.map(mapGroupTime);
  group.check_list = checklists;
  group.members = rawMembers.map((u) => ({
    user_id: u.user_id,
    display_name: u.display_name,
    image_path: u.image_path ?? undefined,
  }));
  return group;
}

export async function createGroupTime(
  groupId: number,
  data: {
    weekday: string;
    start_time: string;
    end_time: string;
    location: string;
  },
): Promise<{ groupTimeId: number }> {
  return apiFetch(`/groups/${groupId}/times`, {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify(data),
  });
}

export async function updateGroupTime(
  groupId: number,
  timeId: number,
  data: {
    weekday: string;
    start_time: string;
    end_time: string;
    location: string;
  },
): Promise<void> {
  return apiFetch(`/groups/${groupId}/times/${timeId}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify(data),
  });
}

export async function deleteGroupTime(
  groupId: number,
  timeId: number,
): Promise<void> {
  return apiFetch(`/groups/${groupId}/times/${timeId}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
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

export async function getPerformances(
  id: number,
  filters?: { childId?: number },
): Promise<PerformanceData[]> {
  const query = filters?.childId != null ? `?childId=${filters.childId}` : "";
  return apiFetch(`/groups/${id}/performances${query}`, {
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
