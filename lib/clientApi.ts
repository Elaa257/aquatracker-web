"use client";

import { ProfileType } from "@/types/dto/UserProfile";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { PerformanceData } from "@/types/dto/PerformanceData";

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

export function deleteUser(userId: number) {
  return apiFetch<void>(`/api/users/${userId}`, { method: "DELETE" });
}

export function updateUser(userId: number, data: object) {
  return apiFetch<ProfileType>(`/api/users/${userId}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function createChild(
  parentId: number,
  data: { loginName: string; displayName: string; password: string },
) {
  return apiFetch(`/api/users/${parentId}/children`, {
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
