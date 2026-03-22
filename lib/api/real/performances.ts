/* eslint-disable @typescript-eslint/no-unused-vars */
import { PerformanceData } from "@/types/dto/PerformanceData";
import { PerformancesApi } from "../types";

export const performances: PerformancesApi = {
  async getAll(_params): Promise<PerformanceData[]> {
    throw new Error("Not implemented");
  },
  async get(_performanceId): Promise<PerformanceData> {
    throw new Error("Not implemented");
  },
  async update(_performanceId, _data): Promise<PerformanceData> {
    throw new Error("Not implemented");
  },
  async delete(_performanceId): Promise<void> {
    throw new Error("Not implemented");
  },
};
