/* eslint-disable @typescript-eslint/no-unused-vars */
import { ChildProfile, ProfileType, Role } from "@/types/dto/UserProfile";
import { PerformanceData } from "@/types/dto/PerformanceData";
import {
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
  fakeTrainer,
} from "./testData";
import { UsersApi } from "../types";

const allProfiles: ProfileType[] = [
  fakeTrainer,
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
];

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const users: UsersApi = {
  async getAll(): Promise<ProfileType[]> {
    await delay(200);
    return allProfiles;
  },

  async get(userId): Promise<ProfileType> {
    await delay(200);
    const profile = allProfiles.find((p) => p.userId === userId);
    if (!profile) throw new Error("User not found");
    return profile;
  },

  async create(_data): Promise<ProfileType> {
    throw new Error("Not implemented");
  },

  async update(
    userId,
    updatedProfile,
    _currentPassword,
  ): Promise<ProfileType | undefined> {
    await delay(500);
    const index = allProfiles.findIndex((p) => p.userId === userId);
    if (index === -1) return undefined;

    allProfiles[index] = { ...allProfiles[index], ...updatedProfile };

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
  },

  async delete(userId): Promise<boolean> {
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
  },

  async getChildren(userId): Promise<ChildProfile[]> {
    await delay(200);
    const profile = allProfiles.find((p) => p.userId === userId);
    if (!profile || profile.role !== Role.parent) return [];
    return (profile as typeof fakeParentProfile).children ?? [];
  },

  async createChild(_parentId, data): Promise<ChildProfile> {
    await delay(300);
    const newChild: ChildProfile = {
      userId: Date.now(),
      role: Role.child,
      displayName: data.displayName,
      loginName: data.loginName,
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
  },

  async getPerformances(_userId): Promise<PerformanceData[]> {
    throw new Error("Not implemented");
  },

  async getChildrenPerformances(_userId): Promise<PerformanceData[]> {
    throw new Error("Not implemented");
  },

  async uploadProfileImage(file): Promise<string> {
    await delay(500);
    return URL.createObjectURL(file);
  },
};
