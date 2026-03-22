export interface FeedbacksApi {
  getAll(): Promise<unknown[]>;
  create(data: unknown): Promise<unknown>;
  update(id: number, data: unknown): Promise<unknown>;
  delete(id: number): Promise<void>;
}
