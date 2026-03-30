import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { TrainingGoal } from "@/types/dto/TrainingGoal";
import { Club } from "@/types/dto/Club";
import { RawPerformance } from "@/lib/clientApi";

export enum Role {
  trainer = "trainer",
  child = "child",
  parent = "parent",
}

export interface UserProfile {
  userId: number;
  displayName: string;
  loginName: string;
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

export interface UserProfileResponse {
  userId: number;
  login_name: string;
  display_name: string;
  image_path: string;
  club?: Club;
  role: Role;
}

export interface ChildProfileResponse extends UserProfileResponse {
  role: Role.child;
  groups: TrainingGroup[];
  trainingData: RawPerformance[];
  competitionData: RawPerformance[];
  trainingGoals: TrainingGoal[];
}

export interface ParentProfileResponse extends UserProfileResponse {
  role: Role.parent;
  children?: ChildProfileResponse[];
}

export interface TrainerProfileResponse extends UserProfileResponse {
  role: Role.trainer;
  groups: TrainingGroup[];
}

export type ProfileResponseType =
  | TrainerProfileResponse
  | ChildProfileResponse
  | ParentProfileResponse;

export interface RegisterRequest {
  login_name: string;
  display_name: string;
  password: string;
  role: string;
  hasAccepted: boolean;
}

export interface LoginRequest {
  login_name: string;
  password: string;
}
