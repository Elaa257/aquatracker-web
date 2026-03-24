"use client";

import { ProfileCard } from "@/components/ProfileCard";
import { ChildProfile, ProfileType, Role } from "@/types/dto/UserProfile";
import { useState } from "react";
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
import Dropdown from "@/components/basic/dropdown";
import ClubModal from "@/components/ClubModal";
import {
  createClub,
  createGroup,
  editClub,
  getCurrentUser,
  joinClub,
} from "@/lib/actions";
import GroupModal from "@/components/GroupModal";
import { useModal } from "@/components/layout/ModalContext";

export default function ProfilePageClient({
  currentProfile,
  clubs,
}: {
  currentProfile: ProfileType;
  clubs: { name: string; email: string; phone: string; club_id: number }[];
}) {
  const [profile, setProfile] = useState(currentProfile);
  const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(
    profile.role === Role.parent && profile.children
      ? profile.children[0]
      : null,
  );

  const [selectedGroup, setSelectedGroup] = useState<TrainingGroup | null>(
    profile.role === Role.trainer && profile.groups ? profile.groups[0] : null,
  );

  // For parents: reset selected group when child changes (groups belong to the child).
  // For trainers: keep the group when selecting a member.
  const handleChildSelect = (child: ChildProfile | null) => {
    setSelectedChild(child);
    if (profile.role === Role.parent) {
      setSelectedGroup(null);
    }
  };

  const { isEditProfileOpen, setIsEditProfileOpen } = useModal();
  const [isGroupModalOpen, setGroupModalOpen] = useState(false);
  const [isClubModalOpen, setIsClubModalOpen] = useState(false);
  const [groupModalMode, setGroupModalMode] = useState<"create" | "edit">(
    "create",
  );
  const [clubModalMode, setClubModalMode] = useState<
    "join" | "create" | "edit"
  >("join");

  const [addChildOpen, setAddChildOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const [selectedProfileId, setSelectedProfileId] = useState<number>();

  const openDeleteConfirm = (selectedProfileId: number) => {
    setSelectedProfileId(selectedProfileId);
    setConfirmDeleteOpen(true);
  };

  const handleClubSelect = (optionId: number) => {
    switch (optionId) {
      case 0:
        setClubModalMode("join");
        break;
      case 1:
        setClubModalMode("create");
        break;
      case 2:
        setClubModalMode("edit");
        break;
      default:
        break;
    }
    setIsClubModalOpen(true);
  };

  const handleGroupSelect = (optionId: number) => {
    switch (optionId) {
      case 0:
        setGroupModalMode("create");
        break;
      case 1:
        setGroupModalMode("edit");
        break;
      default:
        break;
    }
    setGroupModalOpen(true);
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

        <div className="pt-2 flex flex-col gap-2">
          {
            profile.role === Role.trainer && (
              <div className="flex flex-row gap-4 self-end">
                <Dropdown
                  onSelect={handleClubSelect}
                  title={"Verein"}
                  values={["Beitreten", "Erstellen", "Bearbeiten"]}
                />
                <Dropdown
                  onSelect={handleGroupSelect}
                  title={"Gruppe"}
                  values={["Erstellen", "Bearbeiten"]}
                />
              </div>
            )
          }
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

      {isClubModalOpen && (
        <ClubModal
          clubsList={clubs}
          clubData={profile.club}
          open={isClubModalOpen}
          setOpen={setIsClubModalOpen}
          mode={clubModalMode}
          onCreate={async (name, email, phone) => {
            const res = await createClub(name, email, phone);
            await joinClub(res.clubId);
          }}
          onJoin={async (clubId) => {
            await joinClub(clubId);
            const refreshedProfile = await getCurrentUser();
            if (refreshedProfile) {
              setProfile(refreshedProfile);
            }
          }}
          onEdit={async (name, email, phone) => {
            if (!profile.club) return;
            await editClub(profile.club.club_id, name, email, phone);
            const refreshedProfile = await getCurrentUser();
            if (refreshedProfile) {
              setProfile(refreshedProfile);
            }
          }}
        />
      )}

      {isGroupModalOpen && (
        <GroupModal
          open={isGroupModalOpen}
          setOpen={setGroupModalOpen}
          mode={groupModalMode}
          groupData={selectedGroup || undefined}
          onCreate={async (name, times) => {
            await createGroup(name, times);
            const refreshedProfile = await getCurrentUser();
            if (refreshedProfile) {
              setProfile(refreshedProfile);
            }
          }}
        />
      )}

      {isEditProfileOpen && (
        <EditProfileModal
          open={isEditProfileOpen}
          setOpen={setIsEditProfileOpen}
          profile={profile}
          openDeleteConfirm={(userId) => openDeleteConfirm(userId)}
          onSave={async (updatedProfile) => {
            const refreshedProfile = (await fetch("/api/auth/profile").then(
              (r) => r.json(),
            )) as ProfileType;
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

      {addChildOpen && profile.role === Role.parent && (
        <AddChildModal
          open={addChildOpen}
          setOpen={setAddChildOpen}
          onChildAdded={(newChild) => {
            setProfile({
              ...profile,
              children: [...(profile.children ?? []), newChild],
            });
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
    </SubPageWrapper>
  );
}
