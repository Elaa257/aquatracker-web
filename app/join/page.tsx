"use server";
import Button from "@/components/basic/button";
import { InviteDetails } from "@/components/InviteDetails";
import { SubPageWrapper } from "@/components/layout/SubPageWrapper";
import { useAuth } from "@/hooks/useAuth";
import { getSession, getToken } from "@/lib/sessions";
import { getProfile } from "@/services/auth";
import { getInvite, joinByInvite } from "@/services/invites";
import { ColorVariant } from "@/types/theme/color_variants";
import { redirect } from "next/navigation";

export default async function JoinClubPage({
  searchParams,
}: {
  searchParams: Promise<{ invite?: string; group?: string }>;
}) {
  const { invite, group } = await searchParams;
  const { isSignedIn } = await getSession();
  if (!isSignedIn) {
    redirect(
      `/register?callback=/join?invite=${invite}` +
        (group ? `&group=${group}` : ""),
    );
  }
  const profile = await getProfile();
  if (!profile) {
    redirect(
      `/register?callback=/join?invite=${invite}` +
        (group ? `&group=${group}` : ""),
    );
  }

  if (profile.club) {
    redirect(`/profile` + (group ? `?joinGroup=${group}` : ""));
  }

  const inviteInfo = await getInvite(invite ?? "");
  if (new Date(inviteInfo.expires_at) < new Date()) {
    return (
      <SubPageWrapper>
        <div className="max-w-md mx-auto mt-10">
          <p className="text-center text-lg">
            Dieser Einladungslink ist abgelaufen. Bitte kontaktiere den
            Vereinstrainer für einen neuen Link.
          </p>
        </div>
      </SubPageWrapper>
    );
  }

  return (
    <SubPageWrapper>
      <InviteDetails
        invite={invite}
        inviteInfo={inviteInfo}
        group={group ? Number(group) : undefined}
      />
    </SubPageWrapper>
  );
}
