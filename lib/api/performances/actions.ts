"use server";

import { performances as real } from "./real";
import { performances as fake } from "./fake";
import { PerformanceData } from "@/types/dto/PerformanceData";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export async function getPerformances(params?: {
  userId?: number;
  swimStyle?: string;
}) {
  return impl.getAll(params);
}
export async function getPerformance(id: number) {
  return impl.get(id);
}
export async function updatePerformance(
  id: number,
  data: Partial<PerformanceData>,
) {
  return impl.update(id, data);
}
export async function deletePerformance(id: number) {
  return impl.delete(id);
}
