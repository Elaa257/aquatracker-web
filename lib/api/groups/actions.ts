"use server";

import { groups as real } from "./real";
import { groups as fake } from "./fake";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export async function getGroups() {
  return impl.getAll();
}
export async function getGroup(groupId: number) {
  return impl.get(groupId);
}
export async function createGroup(data: { name: string; times: string }) {
  return impl.create(data);
}
export async function updateGroup(
  groupId: number,
  data: { name: string; times: string },
) {
  return impl.update(groupId, data);
}
export async function deleteGroup(groupId: number) {
  return impl.delete(groupId);
}
export async function getGroupMembers(groupId: number) {
  return impl.getMembers(groupId);
}
export async function addGroupMember(groupId: number, userId: number) {
  return impl.addMember(groupId, userId);
}
export async function removeGroupMember(groupId: number, userId: number) {
  return impl.removeMember(groupId, userId);
}
export async function getGroupTrainings(groupId: number) {
  return impl.getTrainings(groupId);
}
export async function getGroupChecklists(groupId: number) {
  return impl.getChecklists(groupId);
}
export async function getGroupPerformances(groupId: number) {
  return impl.getPerformances(groupId);
}
