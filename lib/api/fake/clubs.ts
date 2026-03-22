/* eslint-disable @typescript-eslint/no-unused-vars */
import { Club } from "@/types/dto/Club";
import { ClubsApi } from "../types";

export const clubs: ClubsApi = {
  async getAll(): Promise<Club[]> {
    throw new Error("Not implemented");
  },
  async create(_data): Promise<Club> {
    throw new Error("Not implemented");
  },
  async get(_id): Promise<Club> {
    throw new Error("Not implemented");
  },
  async update(_id, _data): Promise<Club> {
    throw new Error("Not implemented");
  },
  async delete(_id): Promise<void> {
    throw new Error("Not implemented");
  },
};
