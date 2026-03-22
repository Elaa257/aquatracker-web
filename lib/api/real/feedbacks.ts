/* eslint-disable @typescript-eslint/no-unused-vars */
import { FeedbacksApi } from "../types";

export const feedbacks: FeedbacksApi = {
  async getAll(): Promise<unknown[]> {
    throw new Error("Not implemented");
  },
  async create(_data): Promise<unknown> {
    throw new Error("Not implemented");
  },
  async update(_id, _data): Promise<unknown> {
    throw new Error("Not implemented");
  },
  async delete(_id): Promise<void> {
    throw new Error("Not implemented");
  },
};
