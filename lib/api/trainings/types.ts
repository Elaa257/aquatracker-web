import { PerformanceData, Training } from "@/types/dto/PerformanceData";

export interface TrainingsApi {
  create(data: { groupId: number; date: string }): Promise<Training>;
  get(trainingId: number): Promise<Training>;
  update(trainingId: number, data: { date: string }): Promise<Training>;
  delete(trainingId: number): Promise<void>;
  getPerformances(trainingId: number): Promise<PerformanceData[]>;
  createPerformance(
    trainingId: number,
    data: Partial<PerformanceData>,
  ): Promise<PerformanceData>;
}
