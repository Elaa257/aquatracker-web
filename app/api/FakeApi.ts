"use server";

import { ChildProfile, ProfileType, Role } from "@/types/dto/UserProfile";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import {
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
  fakeTrainer,
  fakeTrainingGroup1,
  fakeTrainingGroup2,
} from "@/app/api/testData";
import { getToken } from "@/lib/sessions";

const allProfiles: ProfileType[] = [
  fakeTrainer,
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
];

async function getLoggedInFakeProfile(): Promise<ProfileType> {
  try {
    const token = await getToken();
    const payload = JSON.parse(atob(token.split(".")[1]));
    const role: string = payload.role ?? "";
    if (role === "parent") return fakeParentProfile;
    if (role === "child") return fakeChild1;
    return fakeTrainer;
  } catch {
    return fakeTrainer;
  }
}

// --- Simulated Delay ---
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

// --- API ---

export async function getCurrentUserProfile(): Promise<
  ProfileType | undefined
> {
  await delay(300);
  return await getLoggedInFakeProfile();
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

export async function createChild(
  _parentId: number,
  data: { loginName: string; displayName: string; password: string },
): Promise<ChildProfile> {
  await delay(300);
  const newChild: ChildProfile = {
    userId: Date.now(),
    role: Role.child,
    display_name: data.displayName,
    login_name: data.loginName,
    groups: [],
    trainingData: [],
    competitionData: [],
    trainingGoals: [],
  };
  allProfiles.push(newChild);
  if (fakeParentProfile.children) {
    fakeParentProfile.children.push(newChild);
  } else {
    fakeParentProfile.children = [newChild];
  }
  return newChild;
}

export async function getGroups(): Promise<TrainingGroup[]> {
  await delay(200);
  return [fakeTrainingGroup1, fakeTrainingGroup2];
}

export async function joinGroup(
  groupId: number,
  userId: number,
): Promise<void> {
  await delay(200);
  const group = [fakeTrainingGroup1, fakeTrainingGroup2].find(
    (g) => g.group_id === groupId,
  );
  const child = [
    fakeChild1,
    fakeChild2,
    ...(fakeParentProfile.children ?? []),
  ].find((c) => c.userId === userId);
  if (!group || !child) return;
  if (!group.members.find((m) => m.userId === userId))
    group.members.push(child);
  if (!child.groups.find((g) => g.group_id === groupId))
    child.groups.push(group);
}

export async function leaveGroup(
  groupId: number,
  userId: number,
): Promise<void> {
  await delay(200);
  const group = [fakeTrainingGroup1, fakeTrainingGroup2].find(
    (g) => g.group_id === groupId,
  );
  const child = [
    fakeChild1,
    fakeChild2,
    ...(fakeParentProfile.children ?? []),
  ].find((c) => c.userId === userId);
  if (!group || !child) return;
  group.members = group.members.filter((m) => m.userId !== userId);
  child.groups = child.groups.filter((g) => g.group_id !== groupId);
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
