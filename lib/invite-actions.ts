"use server";

import { api } from "@/lib/api";
import { apiClient } from "@/lib/actions";
import { getToken } from "@/lib/sessions";
import { Role } from "@/types/dto/UserProfile";
import { TrainingGroup } from "@/types/dto/TrainingGroup";

export async function getTrainerGroups(): Promise<TrainingGroup[]> {
  if (process.env.USE_FAKE_API === "true") {
    await new Promise((res) => setTimeout(res, 200));
    const { fakeTrainer } = await import("@/lib/api/fake/testData");
    return fakeTrainer.groups;
  }

  const profile = await api.auth.getProfile();
  if (profile?.role !== Role.trainer) return [];
  return profile.groups ?? [];
}

export async function createInviteAction(): Promise<{ inviteToken: string }> {
  if (process.env.USE_FAKE_API === "true") {
    await new Promise((res) => setTimeout(res, 300));
    return { inviteToken: "dev-fake-invite-token-abc123" };
  }

  const profile = await api.auth.getProfile();
  const clubId = profile?.club?.id;
  if (!clubId) throw new Error("Club ID nicht gefunden");

  return await apiClient("/invites", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await getToken()}`,
    },
    body: JSON.stringify({ club_id: clubId }),
  });
}
