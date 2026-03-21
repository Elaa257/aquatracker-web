"use server";

import { ProfileType } from "@/types/dto/UserProfile";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { getCurrentUser } from "@/lib/actions";
import { apiClient } from "@/lib/actions";
import { getToken } from "@/lib/sessions";

export async function getCurrentUserProfile(): Promise<
  ProfileType | undefined
> {
  return await getCurrentUser();
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function uploadProfileImage(_file: File): Promise<string> {
  throw new Error("Not implemented");
}

export async function updateProfile(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _updatedProfile: ProfileType,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _currentPassword?: string,
): Promise<ProfileType | undefined> {
  throw new Error("Not implemented");
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function deleteProfile(_userId: number): Promise<boolean> {
  throw new Error("Not implemented");
}

export async function createChild(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _parentId: number,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _data: { loginName: string; displayName: string; password: string },
) {
  throw new Error("Not implemented");
}

export async function getGroups(): Promise<TrainingGroup[]> {
  const token = await getToken();
  return await apiClient("/groups", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function joinGroup(
  groupId: number,
  userId: number,
): Promise<void> {
  const token = await getToken();
  await apiClient(`/groups/${groupId}/members`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ userId }),
  });
}

export async function leaveGroup(
  groupId: number,
  userId: number,
): Promise<void> {
  const token = await getToken();
  await apiClient(`/groups/${groupId}/members/${userId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}
