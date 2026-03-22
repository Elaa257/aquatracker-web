/* eslint-disable @typescript-eslint/no-unused-vars */
import { PerformanceData, Training } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/api/client";
import { TrainingsApi } from "./types";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export const trainings: TrainingsApi = {
  async create(_data): Promise<Training> {
    throw new Error("Not implemented: no backend endpoint");
  },

  async get(trainingId): Promise<Training> {
    return apiFetch(`/trainings/${trainingId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async update(trainingId, data): Promise<Training> {
    await apiFetch(`/trainings/${trainingId}`, {
      method: "PUT",
      headers: await authHeader(),
      body: JSON.stringify({ date: data.date }),
    });
    return apiFetch(`/trainings/${trainingId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async delete(trainingId): Promise<void> {
    return apiFetch(`/trainings/${trainingId}`, {
      method: "DELETE",
      headers: await authHeader(),
    });
  },

  async getPerformances(trainingId): Promise<PerformanceData[]> {
    return apiFetch(`/trainings/${trainingId}/performances`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async createPerformance(trainingId, data): Promise<PerformanceData> {
    return apiFetch(`/trainings/${trainingId}/performances`, {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({
        child_id: data.childId,
        time_ms: data.timeMS ?? null,
        distance_m: data.distanceM ?? null,
        swim_style: data.swimStyle ?? null,
      }),
    });
  },
};
