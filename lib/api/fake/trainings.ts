/* eslint-disable @typescript-eslint/no-unused-vars */
import { PerformanceData, Training } from "@/types/dto/PerformanceData";
import { TrainingsApi } from "../types";

export const trainings: TrainingsApi = {
  async create(_data): Promise<Training> {
    throw new Error("Not implemented");
  },
  async get(_trainingId): Promise<Training> {
    throw new Error("Not implemented");
  },
  async update(_trainingId, _data): Promise<Training> {
    throw new Error("Not implemented");
  },
  async delete(_trainingId): Promise<void> {
    throw new Error("Not implemented");
  },
  async getPerformances(_trainingId): Promise<PerformanceData[]> {
    throw new Error("Not implemented");
  },
  async createPerformance(_trainingId, _data): Promise<PerformanceData> {
    throw new Error("Not implemented");
  },
};
