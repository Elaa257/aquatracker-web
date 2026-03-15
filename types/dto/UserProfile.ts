import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { TrainingGoal } from "@/types/dto/TrainingGoal";
import { Club } from "@/types/dto/Club";

export enum Role {
  trainer = "trainer",
  child = "child",
  parent = "parent",
}

export interface UserProfile {
  userId: number;
  displayName: string;
  loginName: string;
  password: string;
  imagePath?: string;
  club?: Club;
  role: Role;
}

export type ProfileType = TrainerProfile | ChildProfile | ParentProfile;

export interface TrainerProfile extends UserProfile {
  role: Role.trainer;
  groups: TrainingGroup[];
}

export interface ChildProfile extends UserProfile {
  role: Role.child;
  groups: TrainingGroup[];
  trainingData: PerformanceData[];
  competitionData: PerformanceData[];
  trainingGoals: TrainingGoal[];
}

export interface ParentProfile extends UserProfile {
  role: Role.parent;
  children?: ChildProfile[];
}
