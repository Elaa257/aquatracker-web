/* eslint-disable @typescript-eslint/no-unused-vars */
import { CheckList, CheckListElement } from "@/types/dto/TrainingGroup";
import { ChecklistsApi } from "../types";

export const checklists: ChecklistsApi = {
  async create(_data): Promise<CheckList> {
    throw new Error("Not implemented");
  },
  async get(_id): Promise<CheckList> {
    throw new Error("Not implemented");
  },
  async update(_id, _data): Promise<CheckList> {
    throw new Error("Not implemented");
  },
  async delete(_id): Promise<void> {
    throw new Error("Not implemented");
  },
  async getElements(_id): Promise<CheckListElement[]> {
    throw new Error("Not implemented");
  },
  async createElement(_data): Promise<CheckListElement> {
    throw new Error("Not implemented");
  },
  async getElement(_id, _elementId): Promise<CheckListElement> {
    throw new Error("Not implemented");
  },
  async updateElement(_id, _elementId, _data): Promise<CheckListElement> {
    throw new Error("Not implemented");
  },
  async deleteElement(_id, _elementId): Promise<void> {
    throw new Error("Not implemented");
  },
};
