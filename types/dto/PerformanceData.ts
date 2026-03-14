import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { Club } from "@/types/dto/Club";

export interface PerformanceData {
  id: number;
  childId: number;
  training: Training | undefined;
  competition: Competition | undefined;
  swimStyle: string;
  distanceM: number;
  timeMS: number;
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

export type PerformanceWithMember = PerformanceData & {
  memberName?: string | undefined;
};
