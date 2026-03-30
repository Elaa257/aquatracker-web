import { PerformanceData } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export async function getAll(params?: {
  userId?: number;
  swimStyle?: string;
}): Promise<PerformanceData[]> {
  const query = new URLSearchParams();
  if (params?.userId) query.set("childId", String(params.userId));
  if (params?.swimStyle) query.set("swimStyle", params.swimStyle);
  const qs = query.toString() ? `?${query.toString()}` : "";
  return apiFetch(`/performances${qs}`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function get(id: number): Promise<PerformanceData> {
  return apiFetch(`/performances/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function update(
  id: number,
  data: Partial<PerformanceData>,
): Promise<PerformanceData> {
  return apiFetch(`/performances/${id}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify({
      child_id: data.childId,
      time_ms: data.timeMS ?? null,
      distance_m: data.distanceM ?? null,
      swim_style: data.swimStyle ?? null,
    }),
  });
}

export async function create(data: {
  groupId: number;
  childId: number;
  swimStyle: string;
  type: "training" | "competition";
  distanceM: number;
  date: string;
  timeMS: number;
  feedback?: string;
}): Promise<PerformanceData> {
  return apiFetch<PerformanceData>(
    `/groups/${data.groupId}/members/${data.childId}/performances`,
    {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({
        child_id: data.childId,
        type: data.type,
        date: new Date(data.date).toISOString(),
        time_ms: data.timeMS ?? null,
        distance_m: data.distanceM ?? null,
        swim_style: data.swimStyle ?? null,
        feedback: data.feedback ?? null,
      }),
    },
  );
}

export async function remove(id: number): Promise<void> {
  return apiFetch(`/performances/${id}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
}
