import { Club } from "@/types/dto/Club";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export async function getAll(): Promise<Club[]> {
  return apiFetch("/clubs", { method: "GET", headers: await authHeader() });
}

export async function create(data: {
  name: string;
  email: string;
  phone?: string;
}): Promise<{ clubId: number }> {
  return apiFetch("/clubs", {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
    }),
  });
}

export async function get(id: number): Promise<Club> {
  return apiFetch(`/clubs/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function update(
  id: number,
  data: { name: string; email: string; phone?: string },
): Promise<{ status: string }> {
  const res = apiFetch<{ status: string }>(`/clubs/${id}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
    }),
  });
  return res;
}

export async function remove(id: number): Promise<void> {
  return apiFetch(`/clubs/${id}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
}

export async function joinClub(clubId: number): Promise<void> {
  return apiFetch(`/clubs/join`, {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({ clubId }),
  });
}
