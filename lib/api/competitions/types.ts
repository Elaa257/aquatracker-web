import { ChildProfile } from "@/types/dto/UserProfile";
import { PerformanceData, Competition } from "@/types/dto/PerformanceData";

export interface CompetitionsApi {
  getAll(): Promise<Competition[]>;
  create(data: Partial<Competition>): Promise<Competition>;
  get(competitionId: number): Promise<Competition>;
  update(
    competitionId: number,
    data: Partial<Competition>,
  ): Promise<Competition>;
  delete(competitionId: number): Promise<void>;
  getParticipants(id: number): Promise<ChildProfile[]>;
  addParticipant(data: {
    competitionId: number;
    userId: number;
  }): Promise<void>;
  removeParticipant(id: number): Promise<void>;
  getPerformances(competitionId: number): Promise<PerformanceData[]>;
  createPerformance(
    competitionId: number,
    data: Partial<PerformanceData>,
  ): Promise<PerformanceData>;
}
