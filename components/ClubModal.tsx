import { ColorVariant } from "@/types/theme/color_variants";
import Dropdown from "@/components/basic/dropdown";
import ProfileImageUpload from "@/components/ProfileImageUpload";
import TextInput from "@/components/basic/text_input";
import { TextInputType } from "@/types/basic_components/text_input";
import Modal from "@/components/basic/modal";
import { ProfileType, Role } from "@/types/dto/UserProfile";
import { useState } from "react";
import { updateProfile, uploadProfileImage } from "@/app/api";
import Button from "@/components/basic/button";
import { EditProfileModalProps } from "@/types/components/profile_modal";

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

    const [displayName, setDisplayName] = useState(selectedProfile.displayName);

    const [currentPassword, setCurrentPassword] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const [profileImg, setProfileImg] = useState(selectedProfile.imagePath);

    const [fileToUpload, setFileToUpload] = useState<File | null>(null);

    const [error, setError] = useState<string | null>(null);

    const reset = () => {
        setPasswordError("");
        setPassword("");
        setPasswordConfirm("");
        setSelectedProfile(selectedProfile);
        setDisplayName(selectedProfile.displayName);
        setProfileImg(selectedProfile.imagePath);
    };

    const handleSelectedProfileChange = (index: number) => {
        const selected = profileOptions[index];
        if (!selected) return;
        setSelectedProfile(selected);
        setDisplayName(selected.displayName);
        setPassword("");
        setProfileImg(selected.imagePath);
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

            if (selectedProfile.imagePath !== profileImg && fileToUpload) {
                uploadedUrl = await uploadProfileImage(fileToUpload);
            }

            const updatedProfile = {
                ...selectedProfile,
                displayName,
                profileImg: uploadedUrl,
                ...(password ? { password } : {}),
            };

            const savedProfile = await updateProfile(updatedProfile, currentPassword);

            if (savedProfile) {
                onSave(savedProfile);
            }

            reset();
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
                if (!success) {
                    setOpen(true);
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
                                    title={selectedProfile.loginName}
                                    values={profileOptions.map((p) => p.loginName)}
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
