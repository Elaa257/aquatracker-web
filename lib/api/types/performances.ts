import { PerformanceData } from "@/types/dto/PerformanceData";

export interface PerformancesApi {
  getAll(params?: {
    userId?: number;
    swimStyle?: string;
  }): Promise<PerformanceData[]>;
  get(performanceId: number): Promise<PerformanceData>;
  update(
    performanceId: number,
    data: Partial<PerformanceData>,
  ): Promise<PerformanceData>;
  delete(performanceId: number): Promise<void>;
}
