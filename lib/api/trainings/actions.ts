"use server";

import { trainings as real } from "./real";
import { trainings as fake } from "./fake";
import { PerformanceData } from "@/types/dto/PerformanceData";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export async function createTraining(data: { groupId: number; date: string }) {
  return impl.create(data);
}
export async function getTraining(id: number) {
  return impl.get(id);
}
export async function updateTraining(id: number, data: { date: string }) {
  return impl.update(id, data);
}
export async function deleteTraining(id: number) {
  return impl.delete(id);
}
export async function getTrainingPerformances(id: number) {
  return impl.getPerformances(id);
}
export async function createTrainingPerformance(
  id: number,
  data: Partial<PerformanceData>,
) {
  return impl.createPerformance(id, data);
}
