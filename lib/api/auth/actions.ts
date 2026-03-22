"use server";

import { auth as real } from "./real";
import { auth as fake } from "./fake";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export async function getProfile() {
  return impl.getProfile();
}
export async function verify() {
  return impl.verify();
}
