"use client";

import { ChildProfile, Profile, Role } from "@/types/dto/UserData";
import ProfileImageUpload from "@/components/ProfileImageUpload";
import { ChildProfileCard } from "@/components/ChildProfileCard";
import { ParentProfileCard } from "@/components/ParentProfileCard";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import TextInput from "@/components/basic/text_input";
import { TextInputType } from "@/types/basic_components/text_input";

interface ProfileCardProps {
  profile: Profile;
  onChildSelect?: (child: ChildProfile) => void;
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
}

export const ProfileCard = ({
  profile,
  onChildSelect,
  onTrainingsGroupSelect,
}: ProfileCardProps) => {
  return (
    <div>
      <div className="flex justify-center">
        <ProfileImageUpload
          src={profile.profileImg}
          alt="Profilbild"
          onUpload={(file) => {
            console.log("Datei ausgewählt:", file);
            // TODO: upload
          }}
        />
      </div>

      <div className="mt-6 space-y-3">
        <TextInput
          type={TextInputType.TEXT}
          title="Name"
          value={profile.displayName}
          readOnly
          disabled
        />

        {profile.role === Role.child && (
          <ChildProfileCard
            onTrainingsGroupSelect={onTrainingsGroupSelect}
            profile={profile}
          />
        )}

        {profile.role === Role.parent && (
          <ParentProfileCard
            onTrainingsGroupSelect={onTrainingsGroupSelect}
            profile={profile}
            onChildSelect={onChildSelect}
          />
        )}

        {profile.role === Role.trainer && <div></div>}
      </div>
    </div>
  );
};
