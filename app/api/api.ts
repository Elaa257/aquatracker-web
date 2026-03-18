"use server";

import { ProfileType } from "@/types/dto/UserProfile";
import { getCurrentUser } from "@/lib/actions";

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
