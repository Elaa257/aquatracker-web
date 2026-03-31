"use client";

import { ProfileType } from "@/types/dto/UserProfile";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { Club } from "@/types/dto/Club";
import { TrainingGoal } from "@/types/dto/TrainingGoal";

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string }).error ?? `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export function getProfile() {
  return apiFetch<ProfileType>("/api/auth/profile");
}

export function getGroups() {
  return apiFetch<TrainingGroup[]>("/api/groups");
}

export function getGroup(id: number) {
  return apiFetch<TrainingGroup>(`/api/groups/${id}`);
}

export function updateGroup(
  groupId: number,
  data: { name: string; times?: string; trainer_id: number },
) {
  return apiFetch<void>(`/api/groups/${groupId}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function createGroup(data: { name: string; trainer_id: number }) {
  return apiFetch<{ group_id: number }>(`/api/groups`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function createGroupTime(
  groupId: number,
  data: {
    weekday: string;
    start_time: string;
    end_time: string;
    location: string;
  },
) {
  return apiFetch<{ groupTimeId: number }>(`/api/groups/${groupId}/times`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function deleteGroupTime(groupId: number, timeId: number) {
  return apiFetch<void>(`/api/groups/${groupId}/times/${timeId}`, {
    method: "DELETE",
  });
}

export function removeGroupMember(groupId: number, userId: number) {
  return apiFetch<void>(`/api/groups/${groupId}/members/${userId}`, {
    method: "DELETE",
  });
}

export function deleteUser(userId: number) {
  return apiFetch<void>(`/api/users/${userId}`, { method: "DELETE" });
}

export function updateUser(userId: number, data: object) {
  return apiFetch<ProfileType>(`/api/users/${userId}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function createChild(data: {
  loginName: string;
  displayName: string;
  password: string;
  clubId?: number;
  groupId?: number;
}) {
  return apiFetch(`/api/users/children`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function joinGroup(groupId: number, userId: number) {
  return apiFetch<void>(`/api/groups/${groupId}/members`, {
    method: "POST",
    body: JSON.stringify({ userId }),
  });
}

export function leaveGroup(groupId: number, userId: number) {
  return apiFetch<void>(`/api/groups/${groupId}/members/${userId}`, {
    method: "DELETE",
  });
}

export type RawPerformance = {
  performance_id: number;
  child_id: number;
  child_name?: string;
  type: "training" | "competition";
  date: string;
  time_ms: number;
  distance_m: number;
  swim_style: string;
  feedback?: string | null;
};

function mapRawPerformance(
  p: RawPerformance,
): PerformanceData & { memberName?: string } {
  return {
    id: p.performance_id,
    childId: p.child_id,
    memberName: p.child_name,
    type: p.type,
    date: p.date,
    swimStyle: p.swim_style,
    distanceM: p.distance_m,
    timeMS: p.time_ms,
    feedback: p.feedback ?? "",
  };
}

export async function getGroupPerformancesForChild(
  groupId: number,
  childId: number,
): Promise<{ performances: PerformanceData[] }> {
  const raw = await apiFetch<{ performances: RawPerformance[] }>(
    `/api/groups/${groupId}/performances?childId=${childId}`,
  );
  return { performances: raw.performances.map(mapRawPerformance) };
}

export async function getGroupPerformances(
  groupId: number,
  childId?: number,
): Promise<{ performances: PerformanceData[] }> {
  const query = childId != null ? `?childId=${childId}` : "";
  const raw = await apiFetch<{ performances: RawPerformance[] }>(
    `/api/groups/${groupId}/performances${query}`,
  );
  return { performances: raw.performances.map(mapRawPerformance) };
}

export function getGoals(groupId: number, childId: number) {
  return apiFetch<TrainingGoal[]>(
    `/api/groups/${groupId}/members/${childId}/goals`,
  );
}

export function createGoal(
  groupId: number,
  childId: number,
  data: { description: string; status: boolean },
) {
  return apiFetch<TrainingGoal>(
    `/api/groups/${groupId}/members/${childId}/goals`,
    { method: "POST", body: JSON.stringify(data) },
  );
}

export function updateGoal(
  groupId: number,
  childId: number,
  goalId: number,
  data: { description: string; status: boolean },
) {
  return apiFetch<void>(
    `/api/groups/${groupId}/members/${childId}/goals/${goalId}`,
    { method: "PUT", body: JSON.stringify(data) },
  );
}

export function createPerformance(data: {
  groupId: number;
  childId: number;
  swimStyle: string;
  distanceM: number;
  type: "training" | "competition";
  date: string;
  timeMS: number;
  feedback?: string;
}) {
  return apiFetch<PerformanceData>("/api/performances", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function createTrainingWithPerformance(data: {
  groupId: number;
  childId: number;
  swimStyle: string;
  distanceM: number;
  date: string;
  timeMS: number;
  feedback?: string;
}) {
  return apiFetch<PerformanceData>("/api/trainings/with-performance", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function createChecklistElement(checklistId: number, text: string) {
  return apiFetch<void>(`/api/checklists/${checklistId}/elements`, {
    method: "POST",
    body: JSON.stringify({ text }),
  });
}

export function updateChecklistElement(elementId: number, text: string) {
  return apiFetch<void>(`/api/checklists/elements/${elementId}`, {
    method: "PUT",
    body: JSON.stringify({ text }),
  });
}

export function deleteChecklistElement(elementId: number) {
  return apiFetch<void>(`/api/checklists/elements/${elementId}`, {
    method: "DELETE",
  });
}

export async function getAllClubs(): Promise<Club[]> {
  return apiFetch("/api/clubs", { method: "GET" });
}

export async function createClub(data: {
  name: string;
  email: string;
  phone?: string;
}): Promise<{ clubId: number }> {
  return await apiFetch("/api/clubs", {
    method: "POST",
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
    }),
  });
}

export async function getClub(id: number): Promise<Club> {
  return apiFetch(`/api/clubs/${id}`, {
    method: "GET",
  });
}

export async function updateClub(
  id: number,
  data: { name: string; email: string; phone?: string },
): Promise<{ status: string }> {
  const res = await apiFetch<{ status: string }>(`/api/clubs/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
    }),
  });
  return res;
}

export async function deletClub(id: number): Promise<void> {
  return apiFetch(`/api/clubs/${id}`, {
    method: "DELETE",
  });
}

export async function joinClub(clubId: number): Promise<{ status: string }> {
  return apiFetch(`api/clubs/join`, {
    method: "POST",
    body: JSON.stringify({ clubId }),
  });
}

export async function createInvitation(
  clubId: number,
): Promise<{ inviteToken: string }> {
  return apiFetch(`/api/invites`, {
    method: "POST",
    body: JSON.stringify({ club_id: clubId }),
  });
}

export async function getInvitation(
  code: string,
): Promise<{ inviteToken: string }> {
  return apiFetch(`/api/invites/${code}`, {
    method: "GET",
  });
}

export async function joinByInvite(code: string) {
  return apiFetch(`/api/invites/join`, {
    method: "POST",
    body: JSON.stringify({ inviteToken: code }),
  });
}
