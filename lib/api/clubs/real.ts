import { Club } from "@/types/dto/Club";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/api/client";
import { ClubsApi } from "./types";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export const clubs: ClubsApi = {
  async getAll(): Promise<Club[]> {
    return apiFetch("/clubs", { method: "GET", headers: await authHeader() });
  },

  async create(data): Promise<Club> {
    return apiFetch("/clubs", {
      method: "POST",
      headers: await authHeader(),
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone ?? null,
      }),
    });
  },

  async get(id): Promise<Club> {
    return apiFetch(`/clubs/${id}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async update(id, data): Promise<Club> {
    await apiFetch(`/clubs/${id}`, {
      method: "PUT",
      headers: await authHeader(),
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone ?? null,
      }),
    });
    return apiFetch(`/clubs/${id}`, {
      method: "GET",
      headers: await authHeader(),
    });
  },

  async delete(id): Promise<void> {
    return apiFetch(`/clubs/${id}`, {
      method: "DELETE",
      headers: await authHeader(),
    });
  },
};
