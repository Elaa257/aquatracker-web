"use client";

import { ProfileCard } from "@/components/ProfileCard";
import { ChildProfile, ProfileType, Role } from "@/types/dto/UserProfile";
import { useState } from "react";
import { TrainingInfo } from "@/components/TrainingInfo";
import { Card } from "@/components/Card";
import { CogIcon } from "@heroicons/react/20/solid";
import { ChildDashboard } from "@/components/ChildDashboard";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { SubPageWrapper } from "@/components/SubPageWrapper";
import { EditProfileModal } from "@/components/EditProfileModal";
import Modal from "@/components/basic/modal";
import { ColorVariant } from "@/types/theme/color_variants";
import { deleteProfile, getCurrentUserProfile } from "@/app/api/FakeApi";

export default function ProfilePageClient({
  currentProfile,
}: {
  currentProfile: ProfileType;
}) {
  const [profile, setProfile] = useState(currentProfile);

  const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(
    profile.role === Role.parent && profile.children
      ? profile.children[0]
      : null,
  );

  const [selectedGroup, setSelectedGroup] = useState<TrainingGroup | null>(
    null,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const [selectedProfile, setSelectedProfile] = useState<number>();

  const openModal = () => {
    setIsModalOpen(true);
  };

  const openDeleteConfirm = (selectedProfileId: number) => {
    setSelectedProfile(selectedProfileId);
    setConfirmDeleteOpen(true);
  };

  const handleDeleteProfile = async () => {
    try {
      if (selectedProfile) {
        const tmpUser = profile;

        await deleteProfile(selectedProfile);

        if (
          tmpUser.role === Role.parent &&
          selectedProfile !== tmpUser.userId
        ) {
          const updatedProfile = await getCurrentUserProfile();
          if (updatedProfile) {
            setProfile(updatedProfile);
          }
        }
      }

      setConfirmDeleteOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <SubPageWrapper>
      {/*TODO: in Header*/}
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

      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] gap-4 lg:gap-8">
        <div className="flex flex-col gap-4">
          <Card>
            <ProfileCard
              profile={profile}
              selectedChildId={selectedChild?.userId || null}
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
          {profile.role === Role.child && (
            <ChildDashboard profile={profile} isParent={false} />
          )}
          {profile.role === Role.parent && selectedChild && (
            <ChildDashboard profile={selectedChild} isParent={true} />
          )}
        </div>
      </div>

      {isModalOpen && (
        <EditProfileModal
          open={isModalOpen}
          setOpen={setIsModalOpen}
          profile={profile}
          openDeleteConfirm={(userId) => openDeleteConfirm(userId)}
          onSave={async (updatedProfile) => {
            const refreshedProfile = await getCurrentUserProfile();
            if (
              profile.role === Role.parent &&
              updatedProfile.role === Role.child
            ) {
              setSelectedChild(updatedProfile as ChildProfile);
            }
            if (refreshedProfile) {
              setProfile(refreshedProfile);
            }
          }}
        />
      )}

      {confirmDeleteOpen && (
        <Modal
          open={confirmDeleteOpen}
          setOpen={setConfirmDeleteOpen}
          title="Profil wirklich löschen?"
          colorVariant={ColorVariant.ERROR}
          submitText="Löschen"
          cancelText="Abbrechen"
          onSubmit={handleDeleteProfile}
        >
          <p className="text-sm">
            Möchtest du dieses Profil wirklich löschen? Diese Aktion kann nicht
            rückgängig gemacht werden.
          </p>
        </Modal>
      )}
    </SubPageWrapper>
  );
}
