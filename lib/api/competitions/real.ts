/* eslint-disable @typescript-eslint/no-unused-vars */
import { ChildProfile } from "@/types/dto/UserProfile";
import { PerformanceData, Competition } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/api/client";
import { CompetitionsApi } from "./types";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export const competitions: CompetitionsApi = {
  async getAll(): Promise<Competition[]> {
    return apiFetch("/competitions", {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async create(data): Promise<Competition> {
    return apiFetch("/competitions", {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({
        club_id: (data as Competition & { clubId?: number }).clubId,
        date: (data as Competition).date ?? null,
      }),
    });
  },

  async get(competitionId): Promise<Competition> {
    return apiFetch(`/competitions/${competitionId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async update(competitionId, data): Promise<Competition> {
    await apiFetch(`/competitions/${competitionId}`, {
      method: "PUT",
      headers: await authHeader(),
      body: JSON.stringify({
        club_id: (data as Competition & { clubId?: number }).clubId,
        date: (data as Competition).date ?? null,
      }),
    });
    return apiFetch(`/competitions/${competitionId}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async delete(competitionId): Promise<void> {
    return apiFetch(`/competitions/${competitionId}`, {
      method: "DELETE",
      headers: await authHeader(),
    });
  },

  async getParticipants(_id): Promise<ChildProfile[]> {
    throw new Error("Not implemented: no backend endpoint");
  },

  async addParticipant(_data): Promise<void> {
    throw new Error("Not implemented: no backend endpoint");
  },

  async removeParticipant(_id): Promise<void> {
    throw new Error("Not implemented: no backend endpoint");
  },

  async getPerformances(competitionId): Promise<PerformanceData[]> {
    return apiFetch(`/competitions/${competitionId}/performances`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async createPerformance(competitionId, data): Promise<PerformanceData> {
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
  },
};
