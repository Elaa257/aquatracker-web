"use server";

import { checklists as real } from "./real";
import { checklists as fake } from "./fake";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export async function createChecklist(data: { groupId: number; name: string }) {
  return impl.create(data);
}
export async function getChecklist(id: number) {
  return impl.get(id);
}
export async function updateChecklist(id: number, data: { name: string }) {
  return impl.update(id, data);
}
export async function deleteChecklist(id: number) {
  return impl.delete(id);
}
export async function getChecklistElements(id: number) {
  return impl.getElements(id);
}
export async function createChecklistElement(data: {
  checklistId: number;
  text: string;
}) {
  return impl.createElement(data);
}
export async function getChecklistElement(id: number, elementId: number) {
  return impl.getElement(id, elementId);
}
export async function updateChecklistElement(
  id: number,
  elementId: number,
  data: { text: string },
) {
  return impl.updateElement(id, elementId, data);
}
export async function deleteChecklistElement(id: number, elementId: number) {
  return impl.deleteElement(id, elementId);
}
