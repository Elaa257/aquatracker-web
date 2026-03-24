import { PerformanceData, Training } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export async function create(data: {
  groupId: number;
  date: string;
}): Promise<Training> {
  const raw = await apiFetch<{ trainingsId: number }>("/trainings", {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({ group_id: data.groupId, date: data.date }),
  });
  return {
    id: raw.trainingsId,
    group: { id: data.groupId } as never,
    date: data.date,
  };
}

export async function get(id: number): Promise<Training> {
  return apiFetch(`/trainings/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function update(
  id: number,
  data: { date: string },
): Promise<Training> {
  await apiFetch(`/trainings/${id}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify({ date: data.date }),
  });
  return apiFetch(`/trainings/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function remove(id: number): Promise<void> {
  return apiFetch(`/trainings/${id}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
}

export async function getPerformances(id: number): Promise<PerformanceData[]> {
  return apiFetch(`/trainings/${id}/performances`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function createPerformance(
  id: number,
  data: Partial<PerformanceData>,
): Promise<PerformanceData> {
  return apiFetch(`/trainings/${id}/performances`, {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({
      child_id: data.childId,
      time_ms: data.timeMS ?? null,
      distance_m: data.distanceM ?? null,
      swim_style: data.swimStyle ?? null,
      feedback: data.feedback ?? null,
    }),
  });
}
