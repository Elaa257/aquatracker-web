/* eslint-disable @typescript-eslint/no-unused-vars */
import { TrainingGoal } from "@/types/dto/TrainingGoal";
import { GoalsApi } from "../types";

export const goals: GoalsApi = {
  async getAll(): Promise<TrainingGoal[]> {
    throw new Error("Not implemented");
  },
  async create(_data): Promise<TrainingGoal> {
    throw new Error("Not implemented");
  },
  async get(_id): Promise<TrainingGoal> {
    throw new Error("Not implemented");
  },
  async update(_id, _data): Promise<TrainingGoal> {
    throw new Error("Not implemented");
  },
  async delete(_id): Promise<void> {
    throw new Error("Not implemented");
  },
};
