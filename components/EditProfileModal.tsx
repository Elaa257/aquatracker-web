import { ColorVariant } from "@/types/theme/color_variants";
import Dropdown from "@/components/basic/dropdown";
import ProfileImageUpload from "@/components/ProfileImageUpload";
import TextInput from "@/components/basic/text_input";
import { TextInputType } from "@/types/basic_components/text_input";
import Modal from "@/components/basic/modal";
import { ChildProfile, ProfileType, Role } from "@/types/dto/UserProfile";
import { useEffect, useState } from "react";
import Button from "@/components/basic/button";
import { EditProfileModalProps } from "@/types/components/profile_modal";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { getGroups, joinGroup, leaveGroup, updateUser } from "@/lib/clientApi";

export const EditProfileModal = ({
  open,
  setOpen,
  profile,
  openDeleteConfirm,
  onSave,
}: EditProfileModalProps) => {
  const profileOptions =
    profile.role === Role.parent && profile.children
      ? [...profile.children, profile]
      : [profile];

  const [selectedProfile, setSelectedProfile] = useState<ProfileType>(profile);

  const [displayName, setDisplayName] = useState(selectedProfile.display_name);

  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [profileImg, setProfileImg] = useState(selectedProfile.image_path);

  const [fileToUpload, setFileToUpload] = useState<File | null>(null);

  const [allGroups, setAllGroups] = useState<TrainingGroup[]>([]);
  const [childGroups, setChildGroups] = useState<TrainingGroup[]>(
    selectedProfile.role === Role.child
      ? (selectedProfile as ChildProfile).groups
      : [],
  );

  useEffect(() => {
    if (selectedProfile.role === Role.child) {
      const profileGroups = (selectedProfile as ChildProfile).groups;
      getGroups().then((fetchedGroups) => {
        setAllGroups(fetchedGroups);
        setChildGroups(profileGroups);
      });
    }
  }, [selectedProfile]);

  const handleJoin = async (group: TrainingGroup) => {
    await joinGroup(group.group_id, selectedProfile.userId);
    setChildGroups((prev) => [...prev, group]);
  };

  const handleLeave = async (group: TrainingGroup) => {
    await leaveGroup(group.group_id, selectedProfile.userId);
    setChildGroups((prev) => prev.filter((g) => g.group_id !== group.group_id));
  };

  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setPasswordError("");
    setPassword("");
    setPasswordConfirm("");
    setCurrentPassword("");
    setFileToUpload(null);
    setError(null);
    setSelectedProfile(profile);
    setDisplayName(profile.display_name);
    setProfileImg(profile.image_path);
  };

  const handleSelectedProfileChange = (index: number) => {
    const selected = profileOptions[index];
    if (!selected) return;
    setSelectedProfile(selected);
    setDisplayName(selected.display_name);
    setPassword("");
    setProfileImg(selected.image_path);
  };

  const handleDeleteProfileImage = () => {
    setProfileImg("");
    setFileToUpload(null);
  };

  const handleSave = async (): Promise<boolean> => {
    setError(null);

    if (password || passwordConfirm) {
      if (password !== passwordConfirm) {
        setPasswordError("Die Passwörter stimmen nicht überein.");
        return false;
      }
    }

    if (!displayName.trim()) {
      setError("Der Name darf nicht leer sein.");
      return false;
    }

    try {
      let uploadedUrl = profileImg;

      if (selectedProfile.image_path !== profileImg && fileToUpload) {
        // uploadProfileImage not available via API; keep local URL
        uploadedUrl = URL.createObjectURL(fileToUpload);
      }

      const updatedProfile = {
        ...selectedProfile,
        displayName,
        profileImg: uploadedUrl,
        ...(password ? { password } : {}),
        currentPassword,
      };

      const savedProfile = await updateUser(
        selectedProfile.userId,
        updatedProfile,
      );

      const profileToPropagate =
        selectedProfile.role === Role.child
          ? ({ ...selectedProfile, groups: childGroups } as ChildProfile)
          : (savedProfile ?? selectedProfile);
      onSave(profileToPropagate);
      return true;
    } catch {
      setError("Änderungen konnten nicht gespeichert werden.");
      return false;
    }
  };

  const customButtons = [
    {
      label: "Speichern",
      onClick: async () => {
        const success = await handleSave();
        if (success) {
          reset();
          setOpen(false);
        }
      },
      hasVariantColor: true,
    },
    {
      label: "Abbrechen",
      onClick: reset,
      hasVariantColor: false,
    },
    {
      label: "Profil löschen",
      onClick: () => {
        setOpen(false);
        openDeleteConfirm(selectedProfile.userId);
      },
      hasVariantColor: false,
    },
  ];

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={`Profil bearbeiten`}
      colorVariant={ColorVariant.DEFAULT}
      onCancel={reset}
      customButtons={customButtons}
    >
      <div className="flex flex-col space-y-8">
        <div className="flex justify-center">
          <div className="p-3 space-y-3 w-100">
            {profile.role === Role.parent && profile.children && (
              <div className="w-full flex flex-col space-y-3">
                <label className="text-sm">
                  Wähle aus, ob du dein eigenes Profil oder das eines deiner
                  Kinder bearbeiten möchtest.
                </label>
                <Dropdown
                  title={`${selectedProfile.display_name} (${selectedProfile.login_name})`}
                  values={profileOptions.map(
                    (p) => `${p.display_name} (${p.login_name})`,
                  )}
                  onSelect={(index) => handleSelectedProfileChange(index)}
                />
              </div>
            )}

            <TextInput
              type={TextInputType.TEXT}
              title="Name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />

            <TextInput
              type={TextInputType.PASSWORD}
              title="Altes Passwort"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Altes Passwort eingeben"
            />

            <TextInput
              type={TextInputType.PASSWORD}
              title="Neues Passwort"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Neues Passwort eingeben"
            />

            <TextInput
              type={TextInputType.PASSWORD}
              title="Neues Passwort wiederholen"
              value={passwordConfirm}
              annotation={passwordError}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              placeholder="Neues Passwort wiederholen"
            />

            {selectedProfile.role === Role.child && (
              <div className="flex flex-col space-y-2">
                <label className="text-sm font-medium">Trainingsgruppen</label>

                {childGroups.length > 0 && (
                  <div className="flex flex-col gap-1">
                    {childGroups.map((g) => (
                      <div
                        key={g.group_id}
                        className="flex items-center justify-between rounded-md bg-card px-3 py-2 text-sm"
                      >
                        <span>{g.name}</span>
                        <Button
                          onClick={() => handleLeave(g)}
                          className="text-xs px-2 py-1"
                        >
                          Verlassen
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {allGroups.filter(
                  (g) => !childGroups.find((cg) => cg.group_id === g.group_id),
                ).length > 0 && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-500">
                      Verfügbare Gruppen
                    </span>
                    {allGroups
                      .filter(
                        (g) =>
                          !childGroups.find((cg) => cg.group_id === g.group_id),
                      )
                      .map((g) => (
                        <div
                          key={g.group_id}
                          className="flex items-center justify-between rounded-md bg-card px-3 py-2 text-sm opacity-70"
                        >
                          <span>{g.name}</span>
                          <Button
                            onClick={() => handleJoin(g)}
                            className="text-xs px-2 py-1"
                          >
                            Beitreten
                          </Button>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col items-center justify-center pt-2 space-y-2">
              <ProfileImageUpload
                src={profileImg}
                alt="Profilbild"
                onChange={(file) => {
                  setFileToUpload(file);
                  const url = URL.createObjectURL(file);
                  setProfileImg(url);
                }}
              />

              {profileImg && (
                <Button
                  onClick={handleDeleteProfileImage}
                  className="px-2 py-1"
                >
                  <span className="text-xs font-extralight">
                    Profilbild entfernen
                  </span>
                </Button>
              )}

              {error && (
                <p className="text-sm mt-2" color={ColorVariant.ERROR}>
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
