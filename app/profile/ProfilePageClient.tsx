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
import { getCurrentUserProfile } from "@/lib/actions";
import { DeleteProfileModal } from "@/components/DeleteProfileModal";
import { TrainerDashboard } from "@/components/TrainerDashboard";
import Image from "next/image";
import {
  fakeChild1,
  fakeParentProfile,
  fakeTrainer,
} from "@/app/api/testData";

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

  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const [selectedProfileId, setSelectedProfileId] = useState<number>();

  const openDeleteConfirm = (selectedProfileId: number) => {
    setSelectedProfileId(selectedProfileId);
    setConfirmDeleteOpen(true);
  };

  const switchDevProfile = (next: ProfileType) => {
    setProfile(next);
    setSelectedChild(
      next.role === Role.parent && next.children ? next.children[0] : null,
    );
    setSelectedGroup(null);
  };

  return (
    <SubPageWrapper>
      {process.env.NODE_ENV === "development" && (
        <div className="flex gap-2 px-4 py-2 bg-yellow-100 border-b border-yellow-300 text-sm font-medium">
          <span className="text-yellow-700 mr-1">DEV:</span>
          {(
            [
              { label: "Kind", profile: fakeChild1 },
              { label: "Elternteil", profile: fakeParentProfile },
              { label: "Trainer", profile: fakeTrainer },
            ] as const
          ).map(({ label, profile: p }) => (
            <button
              key={label}
              onClick={() => switchDevProfile(p)}
              className={`px-3 py-0.5 rounded border ${
                profile.role === p.role
                  ? "bg-yellow-400 border-yellow-500 text-yellow-900"
                  : "bg-white border-yellow-300 text-yellow-800 hover:bg-yellow-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] gap-4 lg:gap-8">
        <div className="flex flex-col gap-4">
          <Card>
            <ProfileCard
              profile={profile}
              selectedChild={selectedChild || null}
              selectedGroup={selectedGroup}
              onChildSelect={handleChildSelect}
              onTrainingsGroupSelect={setSelectedGroup}
            />
          </Card>

          {selectedGroup && (
            <Card>
              {profile.role === Role.child ? (
                <div className="flex flex-col gap-3">
                  <TrainingInfo group={selectedGroup} isTrainer={false} />
                </div>
              ) : profile.role === Role.parent && selectedChild ? (
                <TrainingInfo group={selectedGroup} isTrainer={false} />
              ) : profile.role === Role.trainer ? (
                <TrainingInfo group={selectedGroup} isTrainer={true} />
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
            <Card>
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
