import { ChildProfile } from "@/types/dto/UserProfile";
import { TrainingGroup, CheckList } from "@/types/dto/TrainingGroup";
import { PerformanceData, Training } from "@/types/dto/PerformanceData";

export interface GroupsApi {
  getAll(): Promise<TrainingGroup[]>;
  create(data: { name: string; times: string }): Promise<TrainingGroup>;
  get(groupId: number): Promise<TrainingGroup>;
  update(
    groupId: number,
    data: { name: string; times: string },
  ): Promise<TrainingGroup>;
  delete(groupId: number): Promise<void>;
  getMembers(groupId: number): Promise<ChildProfile[]>;
  addMember(groupId: number, userId: number): Promise<void>;
  removeMember(groupId: number, userId: number): Promise<void>;
  getTrainings(groupId: number): Promise<Training[]>;
  getChecklists(groupId: number): Promise<CheckList[]>;
  getPerformances(groupId: number): Promise<PerformanceData[]>;
}
