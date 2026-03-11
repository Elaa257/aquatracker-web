import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { TrainingGoal } from "@/types/dto/TrainingGoal";

export enum Role {
  trainer = "trainer",
  child = "child",
  parent = "parent",
}

export interface UserData {
  userId: number;
  displayName: string;
  loginName: string;
  password: string;
  profileImg: string;
  role: Role;
}

export type Profile = TrainerProfile | ChildProfile | ParentProfile;

export interface TrainerProfile extends UserData {
  trainerId: number;
  clubId?: number;
  role: Role.trainer;
}

export interface ChildProfile extends UserData {
  childId: number;
  role: Role.child;
  clubId: number;
  groups: TrainingGroup[];
  trainingData: PerformanceData[];
  competitionData: PerformanceData[];
  trainingGoals: TrainingGoal[];
}

export interface ParentProfile extends UserData {
  parentId: number;
  role: Role.parent;
  children?: ChildProfile[];
}
