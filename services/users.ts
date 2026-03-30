import { ChildProfile, ProfileType } from "@/types/dto/UserProfile";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

export async function getAll(): Promise<ProfileType[]> {
  return apiFetch("/users", { method: "GET", headers: await authHeader() });
}

export async function get(id: number): Promise<ProfileType> {
  return apiFetch(`/users/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function create(data: {
  loginName: string;
  displayName: string;
  password: string;
  role: string;
}): Promise<ProfileType> {
  await apiFetch("/users", {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({
      login_name: data.loginName,
      display_name: data.displayName,
      password: data.password,
      role: data.role,
    }),
  });
  const all = await apiFetch<ProfileType[]>("/users", {
    method: "GET",
    headers: await authHeader(),
  });
  const created = all.find((u) => u.loginName === data.loginName);
  if (!created) throw new Error("User created but could not be retrieved");
  return created;
}

export async function update(
  id: number,
  data: ProfileType & { password?: string; profileImg?: string },
): Promise<ProfileType | undefined> {
  await apiFetch(`/users/${id}`, {
    method: "PUT",
    headers: await authHeader(),
    body: JSON.stringify({
      login_name: data.loginName,
      display_name: data.displayName,
      image_path: data.profileImg ?? data.imagePath,
      role: data.role,
      club_id: data.club?.club_id,
      hasAccepted: true,
      ...(data.password ? { password: data.password } : {}),
    }),
  });
  return apiFetch(`/users/${id}`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function remove(id: number): Promise<boolean> {
  await apiFetch(`/users/${id}`, {
    method: "DELETE",
    headers: await authHeader(),
  });
  return true;
}

export async function getChildren(id: number): Promise<ChildProfile[]> {
  return apiFetch(`/users/${id}/children`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function createChild(data: {
  loginName: string;
  displayName: string;
  password: string;
  clubId?: number;
  groupId?: number;
}): Promise<boolean> {
  const res = await apiFetch(`/users/children`, {
    method: "POST",
    headers: await authHeader(),
    body: JSON.stringify({
      login_name: data.loginName,
      display_name: data.displayName,
      password: data.password,
      ...(data.clubId ? { club_id: data.clubId } : {}),
      ...(data.groupId ? { group_id: data.groupId } : {}),
    }),
  });
  if (!res) throw new Error("Child created but could not be retrieved");
  return true;
}

export async function getPerformances(id: number): Promise<PerformanceData[]> {
  return apiFetch(`/users/${id}/performances`, {
    method: "GET",
    headers: await authHeader(),
  });
}

export async function getChildrenPerformances(
  id: number,
): Promise<PerformanceData[]> {
  return apiFetch(`/users/${id}/children/performances`, {
    method: "GET",
    headers: await authHeader(),
  });
}
