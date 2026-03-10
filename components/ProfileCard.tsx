"use client";

import { useState } from "react";
import { ChildProfile, Profile, Role } from "@/types/dto/UserData";
import Dropdown from "@/components/basic/dropdown";
import ProfileImageUpload from "@/components/ProfileImageUpload";
import { Input } from "@/components/Input";

interface ProfileCardProps {
  profile: Profile;
  onChildSelect?: (child: ChildProfile) => void;
}

export const ProfileCard = ({ profile, onChildSelect }: ProfileCardProps) => {
  const childrenForParent =
    profile.role === Role.parent ? profile.children : [];

  const options = childrenForParent.map(
    (child) => `${child.firstname} ${child.lastname}`,
  );

  const [selectedChildId, setSelectedChildId] = useState<number>(
    childrenForParent[0] ? childrenForParent[0].userId : 0, //TODO: remove
  );

  const selectedChild = childrenForParent.find(
    (child) => child.userId === selectedChildId,
  );

  const handleChange = (index: number) => {
    const child = childrenForParent[index];
    if (child) {
      setSelectedChildId(child.userId);
      if (onChildSelect) onChildSelect(child);
    }
  };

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
        <Input
          label="Name"
          value={profile.firstname + " " + profile.lastname}
          readOnly
        />

        {profile.role === Role.child && (
          <>
            <Input label="Verein" value={profile.group.club.name} readOnly />
            <Input
              label="Trainingsgruppe"
              value={profile.group.name}
              readOnly
            />
            <Input
              label="Trainer"
              value={profile.trainer.firstname + " " + profile.trainer.lastname}
              readOnly
            />
          </>
        )}

        {profile.role === Role.parent && (
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Kind auswählen
            </label>
            <Dropdown
              title={
                selectedChild
                  ? `${selectedChild.firstname} ${selectedChild.lastname}`
                  : "Kind auswählen"
              }
              values={options}
              onSelect={handleChange}
            />
            {selectedChild && (
              <div>
                <Input
                  label="Verein"
                  value={selectedChild.group.club.name}
                  readOnly
                />
                <Input
                  label="Trainingsgruppe"
                  value={selectedChild.group.name}
                  readOnly
                />
                <Input
                  label="Trainer"
                  value={
                    selectedChild.trainer.firstname +
                    " " +
                    selectedChild.trainer.lastname
                  }
                  readOnly
                />
              </div>
            )}
          </div>
        )}

        {/*todo: add trainer profile*/}
        {profile.role === Role.trainer && <div></div>}
      </div>
    </div>
  );
};
