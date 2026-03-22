import { Club } from "@/types/dto/Club";

export interface ClubsApi {
  getAll(): Promise<Club[]>;
  create(data: { name: string; email: string; phone?: string }): Promise<Club>;
  get(id: number): Promise<Club>;
  update(
    id: number,
    data: { name: string; email: string; phone?: string },
  ): Promise<Club>;
  delete(id: number): Promise<void>;
}
