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
import { useModal } from "@/components/layout/ModalContext";
import { useProfile } from "@/hooks/useProfile";
import { useSearchParams } from "next/navigation";
import JoinGroupModal from "@/components/JoinGroupModal";
import { useGroup } from "@/hooks/useGroup";
import { Placeholder } from "@/components/Placeholder";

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
  const [joinGroupOpen, setJoinGroupOpen] = useState(false);
  useEffect(() => {
    if (groupId) Promise.resolve().then(() => setJoinGroupOpen(true));
  }, [groupId]);

  const [selectedGroup, setSelectedGroup] = useState<TrainingGroup | null>(
    profile.role === Role.trainer && profile.groups
      ? profile.groups[0]
      : profile.role === Role.parent && selectedChild?.groups?.length
        ? selectedChild.groups[0]
        : null,
  );

  const { getGroup, data: groupStoreData } = useGroup();
  useEffect(() => {
    if (selectedGroup?.group_id) {
      getGroup(selectedGroup.group_id);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleGroupSelect = (group: TrainingGroup | null) => {
    setSelectedGroup(group);
    if (group?.group_id) {
      getGroup(group.group_id);
    }
  };

  useEffect(() => {
    if (groupStoreData) {
      setSelectedGroup((prev) => ({ // eslint-disable-line
        ...groupStoreData,
        trainer: groupStoreData.trainer ?? prev?.trainer,
      }));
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
              onTrainingsGroupSelect={handleGroupSelect}
              onAddChild={
                profile.role === Role.parent
                  ? () => setAddChildOpen(true)
                  : undefined
              }
            />
          </Card>

          {selectedGroup && (
            <div>
              {profile.role === Role.child ? (
                <Card>
                  <TrainingInfo group={selectedGroup} isTrainer={false} />
                </Card>
              ) : profile.role === Role.parent && selectedChild ? (
                <Card>
                  <TrainingInfo group={selectedGroup} isTrainer={false} />
                </Card>
              ) : profile.role === Role.trainer ? (
                <Card>
                  <TrainingInfo
                    group={selectedGroup}
                    isTrainer={true}
                    onGroupUpdate={setSelectedGroup}
                  />
                </Card>
              ) : null}
            </div>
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
              <Placeholder
                heading={"Noch nichts ausgewählt"}
                text={"Wähle links etwas aus, dann zeige ich dir mehr!"}
              />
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
