import { ColorVariant } from "@/types/theme/color_variants";
import Dropdown from "@/components/basic/dropdown";
import ProfileImageUpload from "@/components/ProfileImageUpload";
import TextInput from "@/components/basic/text_input";
import { TextInputType } from "@/types/basic_components/text_input";
import Modal from "@/components/basic/modal";
import { Profile, Role } from "@/types/dto/UserData";
import { useState } from "react";

interface EditProfileModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  profile: Profile;
}

export const EditProfileModal = ({
  open,
  setOpen,
  profile,
}: EditProfileModalProps) => {
  const profileOptions =
    profile.role === Role.parent && profile.children
      ? [...profile.children, profile]
      : [profile];

  const [selectedProfile, setSelectedProfile] = useState<Profile>(profile);

  const [displayName, setDisplayName] = useState(selectedProfile.displayName);

  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [profileImg, setProfileImg] = useState(selectedProfile.profileImg);

  const reset = () => {
    setPasswordError("");
    setPassword("");
    setPasswordConfirm("");
    setSelectedProfile(profile);
    setDisplayName(profile.displayName);
    setProfileImg(profile.profileImg);
  };

  const handleSelectedProfileChange = (index: number) => {
    const selected = profileOptions[index];
    if (!selected) return;
    setSelectedProfile(selected);
    setDisplayName(selected.displayName);
    setPassword("");
    setProfileImg(selected.profileImg);
  };
  const handleSave = (): boolean => {
    if (password || passwordConfirm) {
      if (password !== passwordConfirm) {
        setPasswordError("Die Passwörter stimmen nicht überein.");
        return false;
      }
    }

    if (!displayName.trim()) {
      setPasswordError("Der Name darf nicht leer sein.");
      return false;
    }

    const updatedProfile = {
      ...selectedProfile,
      displayName,
      profileImg,
      ...(password ? { password } : {}),
    };

    console.log("Speichern:", updatedProfile);

    // TODO: API

    reset();
    return true;
  };

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={`Profil bearbeiten`}
      colorVariant={ColorVariant.DEFAULT}
      onSubmit={() => {
        const success = handleSave();
        if (!success) {
          setOpen(true);
        }
      }}
      onCancel={reset}
      submitText="Speichern"
      cancelText="Abbrechen"
    >
      <div className="flex flex-col space-y-8">
        <div className="flex justify-center">
          <div className="p-4 space-y-4">
            <div className="w-full flex flex-col space-y-3">
              <label className="text-sm">
                Wähle aus, ob du dein eigenes Profil oder das eines deiner
                Kinder bearbeiten möchtest.
              </label>
              <Dropdown
                title={selectedProfile.loginName}
                values={profileOptions.map((p) => p.loginName)}
                onSelect={(index) => handleSelectedProfileChange(index)}
              />
            </div>

            <TextInput
              type={TextInputType.TEXT}
              title="Name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />

            <TextInput
              type={TextInputType.PASSWORD}
              title="Passwort"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Neues Passwort eingeben"
            />

            <TextInput
              type={TextInputType.PASSWORD}
              title="Passwort wiederholen"
              value={passwordConfirm}
              annotation={passwordError}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              placeholder="Neues Passwort wiederholen"
            />

            <div className="flex flex-col items-center justify-center pt-2">
              <ProfileImageUpload
                src={profileImg}
                alt="Profilbild"
                onChange={(file) => {
                  const url = URL.createObjectURL(file);
                  setProfileImg(url);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
