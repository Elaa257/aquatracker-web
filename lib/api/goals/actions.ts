"use server";

import { goals as real } from "./real";
import { goals as fake } from "./fake";
import { TrainingGoal } from "@/types/dto/TrainingGoal";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export async function getGoals() {
  return impl.getAll();
}
export async function getGoal(id: number) {
  return impl.get(id);
}
export async function createGoal(data: Omit<TrainingGoal, "id">) {
  return impl.create(data);
}
export async function updateGoal(id: number, data: Partial<TrainingGoal>) {
  return impl.update(id, data);
}
export async function deleteGoal(id: number) {
  return impl.delete(id);
}
