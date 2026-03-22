/* eslint-disable @typescript-eslint/no-unused-vars */
import { ChildProfile } from "@/types/dto/UserProfile";
import { PerformanceData, Competition } from "@/types/dto/PerformanceData";
import { CompetitionsApi } from "../types";

export const competitions: CompetitionsApi = {
  async getAll(): Promise<Competition[]> {
    throw new Error("Not implemented");
  },
  async create(_data): Promise<Competition> {
    throw new Error("Not implemented");
  },
  async get(_competitionId): Promise<Competition> {
    throw new Error("Not implemented");
  },
  async update(_competitionId, _data): Promise<Competition> {
    throw new Error("Not implemented");
  },
  async delete(_competitionId): Promise<void> {
    throw new Error("Not implemented");
  },
  async getParticipants(_id): Promise<ChildProfile[]> {
    throw new Error("Not implemented");
  },
  async addParticipant(_data): Promise<void> {
    throw new Error("Not implemented");
  },
  async removeParticipant(_id): Promise<void> {
    throw new Error("Not implemented");
  },
  async getPerformances(_competitionId): Promise<PerformanceData[]> {
    throw new Error("Not implemented");
  },
  async createPerformance(_competitionId, _data): Promise<PerformanceData> {
    throw new Error("Not implemented");
  },
};
