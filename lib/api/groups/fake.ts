/* eslint-disable @typescript-eslint/no-unused-vars */
import { ChildProfile } from "@/types/dto/UserProfile";
import { TrainingGroup, CheckList } from "@/types/dto/TrainingGroup";
import { PerformanceData, Training } from "@/types/dto/PerformanceData";
import {
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
  fakeTrainingGroup1,
  fakeTrainingGroup2,
} from "../testData";
import { GroupsApi } from "./types";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const groups: GroupsApi = {
  async getAll(): Promise<TrainingGroup[]> {
    await delay(200);
    return [fakeTrainingGroup1, fakeTrainingGroup2];
  },

  async create(_data): Promise<TrainingGroup> {
    throw new Error("Not implemented");
  },

  async get(groupId): Promise<TrainingGroup> {
    await delay(200);
    const group = [fakeTrainingGroup1, fakeTrainingGroup2].find(
      (g) => g.id === groupId,
    );
    if (!group) throw new Error("Group not found");
    return group;
  },

  async update(_groupId, _data): Promise<TrainingGroup> {
    throw new Error("Not implemented");
  },

  async delete(_groupId): Promise<void> {
    throw new Error("Not implemented");
  },

  async getMembers(groupId): Promise<ChildProfile[]> {
    await delay(200);
    const group = [fakeTrainingGroup1, fakeTrainingGroup2].find(
      (g) => g.id === groupId,
    );
    return group?.members ?? [];
  },

  async addMember(groupId, userId): Promise<void> {
    await delay(200);
    const group = [fakeTrainingGroup1, fakeTrainingGroup2].find(
      (g) => g.id === groupId,
    );
    const child = [
      fakeChild1,
      fakeChild2,
      ...(fakeParentProfile.children ?? []),
    ].find((c) => c.userId === userId);
    if (!group || !child) return;
    if (!group.members.find((m) => m.userId === userId))
      group.members.push(child);
    if (!child.groups.find((g) => g.id === groupId)) child.groups.push(group);
  },

  async removeMember(groupId, userId): Promise<void> {
    await delay(200);
    const group = [fakeTrainingGroup1, fakeTrainingGroup2].find(
      (g) => g.id === groupId,
    );
    const child = [
      fakeChild1,
      fakeChild2,
      ...(fakeParentProfile.children ?? []),
    ].find((c) => c.userId === userId);
    if (!group || !child) return;
    group.members = group.members.filter((m) => m.userId !== userId);
    child.groups = child.groups.filter((g) => g.id !== groupId);
  },

  async getTrainings(_groupId): Promise<Training[]> {
    throw new Error("Not implemented");
  },

  async getChecklists(_groupId): Promise<CheckList[]> {
    throw new Error("Not implemented");
  },

  async getPerformances(_groupId): Promise<PerformanceData[]> {
    throw new Error("Not implemented");
  },
};
