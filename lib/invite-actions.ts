"use server";

import { getProfile } from "@/services/auth";
import { apiClient } from "@/lib/actions";
import { getToken } from "@/lib/sessions";
import { Role } from "@/types/dto/UserProfile";
import { TrainingGroup } from "@/types/dto/TrainingGroup";

export async function getTrainerGroups(): Promise<TrainingGroup[]> {
  const profile = await getProfile();
  if (profile?.role !== Role.trainer) return [];
  return profile.groups ?? [];
}

export async function createInviteAction(): Promise<{ inviteToken: string }> {
  const profile = await getProfile();
  const clubId = profile?.club?.club_id;
  if (!clubId) throw new Error("Club ID nicht gefunden");

  return await apiClient("/invites", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await getToken()}`,
    },
    body: JSON.stringify({ club_id: clubId }),
  });
}
