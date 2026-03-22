"use server";

import { getCurrentUserProfile } from "@/app/api";
import { apiClient } from "@/lib/actions";
import { getToken } from "@/lib/sessions";
import { Role } from "@/types/dto/UserProfile";
import { TrainingGroup } from "@/types/dto/TrainingGroup";

export async function getTrainerGroups(): Promise<TrainingGroup[]> {
  if (process.env.USE_FAKE_API === "true") {
    await new Promise((res) => setTimeout(res, 200));
    const { fakeTrainer } = await import("@/app/api/testData");
    return fakeTrainer.groups;
  }

  const profile = await getCurrentUserProfile();
  if (profile?.role !== Role.trainer) return [];
  return profile.groups ?? [];
}

export async function createInviteAction(): Promise<{ inviteToken: string }> {
  if (process.env.USE_FAKE_API === "true") {
    await new Promise((res) => setTimeout(res, 300));
    return { inviteToken: "dev-fake-invite-token-abc123" };
  }

  const profile = await getCurrentUserProfile();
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
