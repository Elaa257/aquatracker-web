import { CheckList, CheckListElement } from "@/types/dto/TrainingGroup";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

type RawElement = {
  check_list_element_id: number;
  check_list_id: number;
  text: string;
};

type RawChecklist = {
  check_list_id: number;
  group_id: number;
  name: string;
  elements?: RawElement[];
};

function mapElement(raw: RawElement): CheckListElement {
  return {
    check_list_id: raw.check_list_element_id,
    check_list_element_id: raw.check_list_element_id,
    text: raw.text,
  };
}

export function mapChecklist(raw: RawChecklist): CheckList {
  return {
    check_list_id: raw.check_list_id,
    group_id: raw.group_id,
    name: raw.name,
    elements: (raw.elements ?? []).map(mapElement),
  };
}

export async function get(id: number): Promise<CheckList> {
  const { checklist } = await apiFetch<{ checklist: RawChecklist }>(
    `/checklists/${id}`,
    { method: "GET", headers: await authHeader() },
  );
  return mapChecklist(checklist);
}

export async function update(id: number, name: string): Promise<void> {
  await apiFetch(`/checklists/${id}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify({ name }),
  });
}

export async function remove(id: number): Promise<void> {
  return apiFetch(`/checklists/${id}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
}

export async function createElement(
  checklistId: number,
  text: string,
): Promise<void> {
  await apiFetch(`/checklists/${checklistId}/elements`, {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({ text }),
  });
}

export async function updateElement(
  elementId: number,
  text: string,
): Promise<void> {
  await apiFetch(`/checklists/elements/${elementId}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify({ text }),
  });
}

export async function removeElement(elementId: number): Promise<void> {
  return apiFetch(`/checklists/elements/${elementId}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
}
