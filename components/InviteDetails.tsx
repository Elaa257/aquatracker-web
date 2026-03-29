"use client";
import { InvitationResponse } from "@/types/dto/Invite";
import Button from "./basic/button";
import { ColorVariant } from "@/types/theme/color_variants";
import { redirect } from "next/navigation";
import { joinByInvite } from "@/lib/clientApi";

export function InviteDetails({
  invite,
  inviteInfo,
  group,
}: {
  invite?: string;
  inviteInfo: InvitationResponse;
  group?: number;
}) {
  return (
    <div className="max-w-md mx-auto mt-10">
      {invite ? (
        <div className="flex flex-col items-center gap-4">
          <p className="text-center text-lg">
            <strong>{inviteInfo.club_name}</strong> hat dich eingeladen!
            <br />
            Klicke auf dem Knopf um beizutreten.
          </p>
          <Button
            onClick={async () => {
              await joinByInvite(invite);
              redirect(`/profile${group ? `?joinGroup=${group}` : ""}`);
            }}
            colorVariant={ColorVariant.SUCCESS}
          >
            Beitreten
          </Button>
        </div>
      ) : (
        <p className="text-center text-lg">
          Ungültiger Einladungslink. Bitte überprüfe deine E-Mail oder
          kontaktiere den Vereinstrainer.
        </p>
      )}
    </div>
  );
}
