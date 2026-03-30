"use client";
import { InvitationResponse } from "@/types/dto/Invite";
import Button from "./basic/button";
import { ColorVariant } from "@/types/theme/color_variants";
import { redirect } from "next/navigation";
import { joinByInvite } from "@/lib/clientApi";
import { Card } from "@/components/Card";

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
    <Card className="max-w-md mx-auto mt-10">
      {invite ? (
        <div className="flex flex-col items-center gap-4">
          <p className="text-center text-lg">
            <strong>{inviteInfo.club_name}</strong> hat dich eingeladen!
            <br />
            Klicke auf den Button, um beizutreten.
          </p>
          <Button
            onClick={async () => {
              await joinByInvite(invite);
              redirect(`/profile${group ? `?joinGroup=${group}` : ""}`);
            }}
            colorVariant={ColorVariant.DEFAULT}
          >
            Beitreten
          </Button>
        </div>
      ) : (
        <p className="text-center text-lg">
          Ungültiger Einladungslink. Bitte überprüfe deine E-Mail oder
          kontaktiere deinen Trainer.
        </p>
      )}
    </Card>
  );
}
