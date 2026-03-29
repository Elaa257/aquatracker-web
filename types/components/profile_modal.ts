import {
  ParentProfile,
  ProfileType,
  Role,
  TrainerProfile,
} from "@/types/dto/UserProfile";

export interface DeleteProfileModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  currentUser: ParentProfile | TrainerProfile;
  selectedProfileId: number;
  onDeleteChildProfile: (profile: ParentProfile) => void;
}

export interface EditProfileModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  profile: ProfileType;
  openDeleteConfirm: (userId: number) => void;
  onSave: (updatedProfileId: number, updatedProfileRole: Role) => void;
}
