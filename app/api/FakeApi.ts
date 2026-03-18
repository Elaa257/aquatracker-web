"use server";

import { ProfileType } from "@/types/dto/UserProfile";
import {
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
  fakeTrainer,
} from "@/app/api/testData";

const allProfiles: ProfileType[] = [
  fakeTrainer,
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
];

const currentProfile = fakeParentProfile;

// --- Simulated Delay ---
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

// --- API ---

export async function getCurrentUserProfile(): Promise<
  ProfileType | undefined
> {
  await delay(300);
  return currentProfile;
}

export async function uploadProfileImage(file: File): Promise<string> {
  await delay(500);

  return URL.createObjectURL(file);
}

export async function updateProfile(
  updatedProfile: ProfileType,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _currentPassword?: string,
): Promise<ProfileType | undefined> {
  await delay(500);

  const index = allProfiles.findIndex(
    (p) => p.userId === updatedProfile.userId,
  );
  if (index === -1) return undefined;

  allProfiles[index] = {
    ...allProfiles[index],
    ...updatedProfile,
  };

  switch (allProfiles[index].userId) {
    case fakeChild1.userId:
      Object.assign(fakeChild1, updatedProfile);
      break;
    case fakeChild2.userId:
      Object.assign(fakeChild2, updatedProfile);
      break;
    case fakeParentProfile.userId:
      Object.assign(fakeParentProfile, updatedProfile);
      break;
    case fakeTrainer.userId:
      Object.assign(fakeTrainer, updatedProfile);
      break;
  }

  return allProfiles[index];
}

export async function deleteProfile(userId: number): Promise<boolean> {
  await delay(500);

  const index = allProfiles.findIndex((p) => p.userId === userId);
  if (index === -1) return false;

  const profileToDelete = allProfiles[index];

  allProfiles.splice(index, 1);

  if (profileToDelete.role === "child" && fakeParentProfile.children) {
    fakeParentProfile.children = fakeParentProfile.children.filter(
      (child) => child.userId !== userId,
    );
  }

  return true;
}
