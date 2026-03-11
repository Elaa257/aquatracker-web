"use client";

import { ProfileCard } from "@/components/ProfileCard";
import { ChildProfile, Profile, Role } from "@/types/dto/UserData";
import { useState } from "react";
import { TrainingInfo } from "@/components/TrainingInfo";
import { Card } from "@/components/Card";
import { CogIcon } from "@heroicons/react/20/solid";
import { ColorVariant } from "@/types/theme/color_variants";
import Modal from "@/components/basic/modal";
import { ChildDashboard } from "@/components/ChildDashboard";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { SubPageWrapper } from "@/components/SubPageWrapper";
import { TextInputType } from "@/types/basic_components/text_input";
import TextInput from "@/components/basic/text_input";

export default function ProfilePageClient({ profile }: { profile: Profile }) {
  const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(
    profile.role === Role.parent && profile.children
      ? profile.children[0]
      : null,
  );

  const [selectedGroup, setSelectedGroup] = useState<TrainingGroup | null>(
    null,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  return (
    <SubPageWrapper>
      <div className="p-10 grid grid-cols-1 md:grid-cols-[400px_minmax(0,1fr)] gap-8 w-full max-w-[1800px] mx-auto">
        <div className="flex flex-col gap-4">
          <Card>
            <ProfileCard
              profile={profile}
              onChildSelect={setSelectedChild}
              onTrainingsGroupSelect={setSelectedGroup}
            />
          </Card>

          {selectedGroup && (
            <Card>
              {profile.role === Role.child ? (
                <div className="flex flex-col gap-3">
                  <TrainingInfo group={selectedGroup} />
                </div>
              ) : profile.role === Role.parent && selectedChild ? (
                <TrainingInfo group={selectedGroup} />
              ) : null}
            </Card>
          )}
        </div>

        <div>
          {profile.role !== Role.child && (
            <div className="flex justify-end mb-1">
              <button
                onClick={openModal}
                className="p-2 rounded hover:bg-gray-200"
                title="Einstellungen"
              >
                <CogIcon className="h-6 w-6 text-gray-600" />
              </button>
            </div>
          )}

          {profile.role === Role.child && (
            <ChildDashboard profile={profile} isParent={false} />
          )}

          {profile.role === Role.parent && selectedChild && (
            <ChildDashboard profile={selectedChild} isParent={true} />
          )}
        </div>
      </div>

      {isModalOpen && (
        <Modal
          open={isModalOpen}
          setOpen={setIsModalOpen}
          title={`Profil bearbeiten`}
          colorVariant={ColorVariant.DEFAULT}
          onSubmit={() => console.log("Bestätigt")}
          submitText="Speichern"
          cancelText="Abbrechen"
        >
          <TextInput
            type={TextInputType.TEXT}
            title="Anzeigename"
            value={profile.displayName}
          />
          <TextInput
            type={TextInputType.TEXT}
            title="Username"
            value={profile.loginName}
            readOnly
            disabled
          />
        </Modal>
      )}
    </SubPageWrapper>
  );
}
