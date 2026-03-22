import { TrainingGoal } from "@/types/dto/TrainingGoal";

export interface GoalsApi {
  getAll(): Promise<TrainingGoal[]>;
  create(data: Omit<TrainingGoal, "id">): Promise<TrainingGoal>;
  get(id: number): Promise<TrainingGoal>;
  update(id: number, data: Partial<TrainingGoal>): Promise<TrainingGoal>;
  delete(id: number): Promise<void>;
}
