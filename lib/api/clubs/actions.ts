"use server";

import { clubs as real } from "./real";
import { clubs as fake } from "./fake";
import { Club } from "@/types/dto/Club";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export async function getClubs() {
  return impl.getAll();
}
export async function getClub(id: number) {
  return impl.get(id);
}
export async function createClub(data: {
  name: string;
  email: string;
  phone?: string;
}) {
  return impl.create(data);
}
export async function updateClub(
  id: number,
  data: { name: string; email: string; phone?: string },
) {
  return impl.update(id, data);
}
export async function deleteClub(id: number) {
  return impl.delete(id);
}
