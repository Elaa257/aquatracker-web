"use client";

import { ChildProfile, ProfileType, Role } from "@/types/dto/UserProfile";
import { ChildProfileCard } from "@/components/ChildProfileCard";
import { ParentProfileCard } from "@/components/ParentProfileCard";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import TextInput from "@/components/basic/text_input";
import { TextInputType } from "@/types/basic_components/text_input";
import Image from "next/image";

interface ProfileCardProps {
  profile: ProfileType;
  selectedChildId: number | null;
  onChildSelect?: (child: ChildProfile) => void;
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
}

export const ProfileCard = ({
  profile,
  selectedChildId,
  onChildSelect,
  onTrainingsGroupSelect,
}: ProfileCardProps) => {
  return (
    <div>
      <div className="flex justify-center">
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden">
          {/*TODO: default placeholder image*/}
          {profile.imagePath && (
            <Image
              src={profile.imagePath}
              alt={"Profilbild"}
              width={170}
              height={170}
              className="object-cover w-full h-full rounded-full"
            />
          )}
        </div>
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
            selectedChildId={selectedChildId}
            profile={profile}
            onChildSelect={onChildSelect}
          />
        )}

        {profile.role === Role.trainer && <div></div>}
      </div>
    </div>
  );
};
