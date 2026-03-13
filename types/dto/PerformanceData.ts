import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { Club } from "@/types/dto/Club";

export interface PerformanceData {
  id: number;
  childId: number;
  training: Training | undefined;
  competition: Competition | undefined;
  swimStyle: string;
  distanceM: string;
  timeMS: string;
  feedback: string;
}

export interface Training {
  id: number;
  group: TrainingGroup;
  date: string;
}

export interface Competition {
  id: number;
  club: Club;
  date: string;
  startTime: string;
  endTime: string;
}

export enum PerformanceDataType {
  training = "training",
  competition = "competition",
}
