import { ColorVariant } from "@/types/theme/color_variants";
import Modal from "@/components/basic/modal";
import { useState } from "react";
import { deleteProfile, getCurrentUserProfile } from "@/app/api/FakeApi";
import { ParentProfile, Role } from "@/types/dto/UserProfile";
import { DeleteProfileModalProps } from "@/types/components/profile_modal";

export const DeleteProfileModal = ({
  open,
  setOpen,
  selectedProfileId,
  onDeleteChildProfile,
  currentUser,
}: DeleteProfileModalProps) => {
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleDeleteProfile = async () => {
    try {
      if (selectedProfileId) {
        const tmpUser = currentUser;

        await deleteProfile(selectedProfileId);

        if (
          tmpUser.role === Role.parent &&
          selectedProfileId !== tmpUser.userId
        ) {
          const updatedProfile = await getCurrentUserProfile();
          if (updatedProfile) {
            onDeleteChildProfile(updatedProfile as ParentProfile);
          }
        }
        //TODO: redirekt if own profile deleted
      }
    } catch {
      setDeleteError("Profil konnte nicht gelöscht werden.");
    }
  };

  return (
    <Modal
      open={open}
      setOpen={setOpen}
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

      {deleteError && (
        <p className="text-sm mt-2" color={ColorVariant.ERROR}>
          {deleteError}
        </p>
      )}
    </Modal>
  );
};
