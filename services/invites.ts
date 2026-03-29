import { apiFetch } from "@/lib/client";
import { getToken } from "@/lib/sessions";
import { InvitationResponse } from "@/types/dto/Invite";

export async function getInvite(code: string): Promise<InvitationResponse> {
  try {
    const res = await apiFetch<InvitationResponse>(`/invites/${code}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await getToken()}`,
      },
    });
    if (!res) {
      throw new Error("Failed to fetch invite");
    }
    return res;
  } catch (e) {
    console.error("Failed to fetch invite:", e);
    throw e;
  }
}

export async function joinByInvite(code: string) {
  try {
    return apiFetch(`/invites/join`, {
      method: "POST",
      body: JSON.stringify({ inviteToken: code }),
      headers: {
        Authorization: `Bearer ${await getToken()}`,
      },
    });
  } catch (e) {
    console.error("Failed to join by invite:", e);
    throw e;
  }
}
