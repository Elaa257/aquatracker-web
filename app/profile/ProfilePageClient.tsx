"use client";

import { ProfileCard } from "@/components/ProfileCard";
import { ChildProfile, ProfileType, Role } from "@/types/dto/UserProfile";
import { useEffect, useState } from "react";
import { TrainingInfo } from "@/components/TrainingInfo";
import { Card } from "@/components/Card";
import { ChildDashboard } from "@/components/ChildDashboard";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { SubPageWrapper } from "@/components/layout/SubPageWrapper";
import { EditProfileModal } from "@/components/EditProfileModal";
import { DeleteProfileModal } from "@/components/DeleteProfileModal";
import { AddChildModal } from "@/components/AddChildModal";
import { TrainerDashboard } from "@/components/TrainerDashboard";
import Image from "next/image";
import { useModal } from "@/components/layout/ModalContext";
import { useProfile } from "@/hooks/useProfile";
import { useSearchParams } from "next/navigation";
import JoinGroupModal from "@/components/JoinGroupModal";
import { useGroup } from "@/hooks/useGroup";

export default function ProfilePageClient({
  currentProfile,
}: {
  currentProfile: ProfileType;
}) {
  const [profile, setProfile] = useState(currentProfile);
  const { setProfile: setGlobalProfile } = useProfile();
  useEffect(() => {
    setGlobalProfile(currentProfile);
  }, [currentProfile, setGlobalProfile]);
  const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(
    profile.role === Role.parent && profile.children
      ? profile.children[0]
      : null,
  );

  const searchParams = useSearchParams();
  const groupId = searchParams.get("joinGroup") || undefined;
  const [joinGroupOpen, setJoinGroupOpen] = useState(!!groupId);

  const [selectedGroup, setSelectedGroup] = useState<TrainingGroup | null>(
    profile.role === Role.trainer && profile.groups ? profile.groups[0] : null,
  );

  const { getGroup, data: groupStoreData } = useGroup();
  useEffect(() => {
    if (profile.role === Role.trainer && selectedGroup?.group_id) {
      getGroup(selectedGroup.group_id);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (groupStoreData) {
      setSelectedGroup(groupStoreData); // eslint-disable-line
    }
  }, [groupStoreData]);

  // For parents: reset selected group when child changes (groups belong to the child).
  // For trainers: keep the group when selecting a member.
  const handleChildSelect = (child: ChildProfile | null) => {
    setSelectedChild(child);
    if (profile.role === Role.parent) {
      setSelectedGroup(null);
    }
  };

  const { isEditProfileOpen, setIsEditProfileOpen } = useModal();

  const [addChildOpen, setAddChildOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const [selectedProfileId, setSelectedProfileId] = useState<number>();

  const openDeleteConfirm = (selectedProfileId: number) => {
    setSelectedProfileId(selectedProfileId);
    setConfirmDeleteOpen(true);
  };

  return (
    <SubPageWrapper>
      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] gap-4 lg:gap-8">
        <div className="flex flex-col gap-4">
          <Card>
            <ProfileCard
              profile={profile}
              selectedChild={selectedChild || null}
              selectedGroup={selectedGroup}
              onChildSelect={handleChildSelect}
              onTrainingsGroupSelect={setSelectedGroup}
              onAddChild={
                profile.role === Role.parent
                  ? () => setAddChildOpen(true)
                  : undefined
              }
            />
          </Card>

          {selectedGroup && (
            <Card>
              {profile.role === Role.child ? (
                <TrainingInfo group={selectedGroup} isTrainer={false} />
              ) : profile.role === Role.parent && selectedChild ? (
                <TrainingInfo group={selectedGroup} isTrainer={false} />
              ) : profile.role === Role.trainer ? (
                <TrainingInfo
                  group={selectedGroup}
                  isTrainer={true}
                  onGroupUpdate={setSelectedGroup}
                />
              ) : null}
            </Card>
          )}
        </div>

        <div>
          {profile.role === Role.child ? (
            <ChildDashboard profile={profile} isParent={false} />
          ) : profile.role === Role.parent && selectedChild ? (
            <ChildDashboard profile={selectedChild} isParent={true} />
          ) : profile.role === Role.trainer && selectedGroup ? (
            <TrainerDashboard
              group={selectedGroup}
              selectedChild={selectedChild}
            />
          ) : (
            <Card className="w-full lg:max-w-4xl">
              <div className="flex items-center justify-center py-10 text-center text-gray-500">
                <div className="flex flex-col md:flex-row items-center gap-4">
                  <div className="flex flex-col gap-2 max-w-xs">
                    <h2 className="text-lg font-semibold text-gray-800">
                      Noch nichts ausgewählt
                    </h2>
                    <p className="text-base">
                      Wähle links etwas aus, dann zeige ich dir mehr!
                    </p>
                  </div>
                  <Image
                    src={"/mascot-happy.svg"}
                    alt="Maskottchen"
                    width={160}
                    height={160}
                    className="w-18 h-18 md:w-40 md:h-40"
                  />
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      {isEditProfileOpen && (
        <EditProfileModal
          open={isEditProfileOpen}
          setOpen={setIsEditProfileOpen}
          profile={profile}
          openDeleteConfirm={(userId) => openDeleteConfirm(userId)}
          onSave={async (updatedProfileId, updatedProfileRole) => {
            const refreshedProfile = (await fetch("/api/auth/profile").then(
              (r) => r.json(),
            )) as ProfileType;

            if (refreshedProfile) {
              setProfile(refreshedProfile);
              setGlobalProfile(refreshedProfile);

              if (
                refreshedProfile.role === Role.parent &&
                updatedProfileRole === Role.child
              ) {
                const updatedChild = refreshedProfile.children?.find(
                  (c) => c.userId === updatedProfileId,
                );

                if (updatedChild) {
                  setSelectedChild(updatedChild);
                }
              }
            }
          }}
        />
      )}

      {addChildOpen && profile.role === Role.parent && (
        <AddChildModal
          open={addChildOpen}
          setOpen={setAddChildOpen}
          parentId={profile.userId}
          onChildAdded={() => {
            setAddChildOpen(false);
          }}
        />
      )}

      {confirmDeleteOpen &&
        selectedProfileId &&
        profile.role !== Role.child && (
          <DeleteProfileModal
            open={confirmDeleteOpen}
            setOpen={setConfirmDeleteOpen}
            currentUser={profile}
            selectedProfileId={selectedProfileId}
            onDeleteChildProfile={(profile) => setProfile(profile)}
          />
        )}

      {profile.role === Role.parent && (
        <JoinGroupModal
          open={joinGroupOpen}
          setOpen={setJoinGroupOpen}
          groupId={groupId ? Number(groupId) : 2}
        />
      )}
    </SubPageWrapper>
  );
}
