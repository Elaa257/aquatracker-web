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

export async function createTrainingWithPerformance(
  groupId: number,
  childId: number,
  data: {
    swimStyle: string;
    distanceM: number;
    date: string;
    timeMS: number;
    feedback: string;
  },
): Promise<PerformanceData> {
  const training = await impl.create({ groupId, date: data.date });
  return impl.createPerformance(training.id, {
    childId,
    swimStyle: data.swimStyle,
    distanceM: data.distanceM,
    timeMS: data.timeMS,
    feedback: data.feedback,
  });
}
