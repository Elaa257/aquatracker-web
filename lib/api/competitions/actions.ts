"use server";

import { competitions as real } from "./real";
import { competitions as fake } from "./fake";
import { PerformanceData, Competition } from "@/types/dto/PerformanceData";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export async function getCompetitions() {
  return impl.getAll();
}
export async function getCompetition(id: number) {
  return impl.get(id);
}
export async function createCompetition(data: Partial<Competition>) {
  return impl.create(data);
}
export async function updateCompetition(
  id: number,
  data: Partial<Competition>,
) {
  return impl.update(id, data);
}
export async function deleteCompetition(id: number) {
  return impl.delete(id);
}
export async function getCompetitionParticipants(id: number) {
  return impl.getParticipants(id);
}
export async function addCompetitionParticipant(data: {
  competitionId: number;
  userId: number;
}) {
  return impl.addParticipant(data);
}
export async function removeCompetitionParticipant(id: number) {
  return impl.removeParticipant(id);
}
export async function getCompetitionPerformances(id: number) {
  return impl.getPerformances(id);
}
export async function createCompetitionPerformance(
  id: number,
  data: Partial<PerformanceData>,
) {
  return impl.createPerformance(id, data);
}
