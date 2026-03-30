import { TrainingGoal } from "@/types/dto/TrainingGoal";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

type RawGoal = {
  goal_id: number;
  child_id: number;
  end_date: string;
  description: string;
  status: number;
};

function mapGoal(raw: RawGoal): TrainingGoal {
  return {
    id: raw.goal_id,
    childId: raw.child_id,
    description: raw.description,
    endDate: raw.end_date,
    status: raw.status === 1,
  };
}

export async function getAll(): Promise<TrainingGoal[]> {
  const raw = await apiFetch<RawGoal[]>("/goals", {
    method: "GET",
    headers: await authHeader(),
  });
  return raw.map(mapGoal);
}

export async function create(
  data: Omit<TrainingGoal, "id">,
): Promise<TrainingGoal> {
  const raw = await apiFetch<RawGoal>("/goals", {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({
      child_id: data.childId,
      end_date: data.endDate,
      description: data.description,
      status: String(data.status),
    }),
  });
  return mapGoal(raw);
}

export async function get(id: number): Promise<TrainingGoal> {
  const raw = await apiFetch<RawGoal>(`/goals/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
  return mapGoal(raw);
}

export async function update(
  id: number,
  data: Partial<TrainingGoal>,
): Promise<void> {
  await apiFetch(`/goals/${id}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify({
      ...(data.childId !== undefined && { child_id: data.childId }),
      ...(data.endDate !== undefined && { end_date: data.endDate }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.status !== undefined && { status: String(data.status) }),
    }),
  });
}

export async function remove(id: number): Promise<void> {
  return apiFetch(`/goals/${id}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
}

export async function getForGroupMember(
  groupId: number,
  childId: number,
): Promise<TrainingGoal[]> {
  const raw = await apiFetch<RawGoal[]>(
    `/groups/${groupId}/members/${childId}/goals`,
    { method: "GET", headers: await authHeader() },
  );
  return raw.map(mapGoal);
}

export async function createForGroupMember(
  groupId: number,
  childId: number,
  data: { description: string; status: boolean },
): Promise<TrainingGoal> {
  const raw = await apiFetch<RawGoal>(
    `/groups/${groupId}/members/${childId}/goals`,
    {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({
        child_id: childId,
        description: data.description,
        status: data.status,
      }),
    },
  );
  return mapGoal(raw);
}

export async function updateForGroupMember(
  groupId: number,
  childId: number,
  goalId: number,
  data: { description: string; status: boolean },
): Promise<void> {
  await apiFetch(`/groups/${groupId}/members/${childId}/goals/${goalId}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify({
      child_id: childId,
      description: data.description,
      status: data.status,
    }),
  });
}
