"use server";
import { InviteDetails } from "@/components/InviteDetails";
import { SubPageWrapper } from "@/components/layout/SubPageWrapper";
import { getSession } from "@/lib/sessions";
import { getProfile } from "@/services/auth";
import { getInvite } from "@/services/invites";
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
            Dieser Einladungslink ist abgelaufen. Bitte kontaktiere deinen
            Trainer oder deine Trainerin für einen neuen Link.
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
