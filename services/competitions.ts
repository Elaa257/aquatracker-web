import { Competition, PerformanceData } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export async function getAll(): Promise<Competition[]> {
  return apiFetch("/competitions", {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function create(data: Partial<Competition>): Promise<Competition> {
  return apiFetch("/competitions", {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({
      club_id: (data as Competition & { clubId?: number }).clubId,
      date: (data as Competition).date ?? null,
    }),
  });
}

export async function get(id: number): Promise<Competition> {
  return apiFetch(`/competitions/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function update(
  id: number,
  data: Partial<Competition>,
): Promise<Competition> {
  await apiFetch(`/competitions/${id}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify({
      club_id: (data as Competition & { clubId?: number }).clubId,
      date: (data as Competition).date ?? null,
    }),
  });
  return apiFetch(`/competitions/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function remove(id: number): Promise<void> {
  return apiFetch(`/competitions/${id}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
}

export async function getPerformances(
  competitionId: number,
): Promise<PerformanceData[]> {
  return apiFetch(`/competitions/${competitionId}/performances`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function createPerformance(
  competitionId: number,
  data: Partial<PerformanceData>,
): Promise<PerformanceData> {
  return apiFetch(`/competitions/${competitionId}/performances`, {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({
      child_id: data.childId,
      time_ms: data.timeMS ?? null,
      distance_m: data.distanceM ?? null,
      swim_style: data.swimStyle ?? null,
    }),
  });
}
