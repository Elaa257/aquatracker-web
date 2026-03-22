"use server";

import { users as real } from "./real";
import { users as fake } from "./fake";
import { ProfileType } from "@/types/dto/UserProfile";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export async function getUsers() {
  return impl.getAll();
}
export async function getUser(userId: number) {
  return impl.get(userId);
}
export async function createUser(data: {
  loginName: string;
  displayName: string;
  password: string;
  role: string;
}) {
  return impl.create(data);
}
export async function updateUser(
  userId: number,
  data: ProfileType,
  currentPassword?: string,
) {
  return impl.update(userId, data, currentPassword);
}
export async function deleteUser(userId: number) {
  return impl.delete(userId);
}
export async function getUserChildren(userId: number) {
  return impl.getChildren(userId);
}
export async function createChild(
  parentId: number,
  data: { loginName: string; displayName: string; password: string },
) {
  return impl.createChild(parentId, data);
}
export async function getUserPerformances(userId: number) {
  return impl.getPerformances(userId);
}
export async function getChildrenPerformances(userId: number) {
  return impl.getChildrenPerformances(userId);
}
export async function uploadProfileImage(file: File) {
  return impl.uploadProfileImage(file);
}
