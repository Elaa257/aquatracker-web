"use client";

import { Role } from "@/types/dto/UserProfile";
import { ChildProfileCard } from "@/components/ChildProfileCard";
import { ParentProfileCard } from "@/components/ParentProfileCard";
import TextInput from "@/components/basic/text_input";
import { TextInputType } from "@/types/basic_components/text_input";
import Image from "next/image";
import { ProfileCardProps } from "@/types/components/card_props";
import { TrainerProfileCard } from "@/components/TrainerProfileCards";
import Button from "@/components/basic/button";
import { useModal } from "@/components/layout/ModalContext";

export const ProfileCard = ({
  profile,
  selectedChild,
  onChildSelect,
  onTrainingsGroupSelect,
  selectedGroup,
  onAddChild,
}: ProfileCardProps) => {
  const { setIsEditProfileOpen } = useModal();

  return (
    <div>
      <div className="flex justify-center">
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden">
          {/*TODO: default placeholder image*/}
          {profile.image_path && (
            <Image
              src={profile.image_path}
              alt={"Profilbild"}
              width={170}
              height={170}
              className="object-cover w-full h-full rounded-full"
            />
          )}
        </div>
      </div>

      {profile.role !== Role.child && (
        <div className="flex justify-center mt-3">
          <Button onClick={() => setIsEditProfileOpen(true)}>
            Profil bearbeiten
          </Button>
        </div>
      )}

      <div className="mt-6 space-y-3">
        <TextInput
          type={TextInputType.TEXT}
          title="Name"
          value={profile.display_name}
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
            selectedChild={selectedChild}
            selectedGroup={selectedGroup}
            profile={profile}
            onChildSelect={onChildSelect}
            onAddChild={onAddChild}
          />
        )}

        {profile.role === Role.trainer && (
          <TrainerProfileCard
            profile={profile}
            onTrainingsGroupSelect={onTrainingsGroupSelect}
            selectedGroup={selectedGroup}
            selectedChild={selectedChild}
            onChildSelect={onChildSelect}
          />
        )}
      </div>
    </div>
  );
};
