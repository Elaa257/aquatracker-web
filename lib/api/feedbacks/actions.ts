"use server";

import { feedbacks as real } from "./real";
import { feedbacks as fake } from "./fake";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export async function getFeedbacks() {
  return impl.getAll();
}
export async function createFeedback(data: unknown) {
  return impl.create(data);
}
export async function updateFeedback(id: number, data: unknown) {
  return impl.update(id, data);
}
export async function deleteFeedback(id: number) {
  return impl.delete(id);
}
