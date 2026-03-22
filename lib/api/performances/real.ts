import { PerformanceData } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/api/client";
import { PerformancesApi } from "./types";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export const performances: PerformancesApi = {
  async getAll(params): Promise<PerformanceData[]> {
    const query = new URLSearchParams();
    if (params?.userId) query.set("childId", String(params.userId));
    if (params?.swimStyle) query.set("swimStyle", params.swimStyle);
    const qs = query.toString() ? `?${query.toString()}` : "";
    return apiFetch(`/performances${qs}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async get(performanceId): Promise<PerformanceData> {
    return apiFetch(`/performances/${performanceId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async update(performanceId, data): Promise<PerformanceData> {
    return apiFetch(`/performances/${performanceId}`, {
      method: "PUT",
      headers: await authHeader(),
      body: JSON.stringify({
        child_id: data.childId,
        time_ms: data.timeMS ?? null,
        distance_m: data.distanceM ?? null,
        swim_style: data.swimStyle ?? null,
      }),
    });
  },

  async delete(performanceId): Promise<void> {
    return apiFetch(`/performances/${performanceId}`, {
      method: "DELETE",
      headers: await authHeader(),
    });
  },
};
