"use client";

import { useState } from "react";
import Modal from "@/components/basic/modal";
import TextInput from "@/components/basic/text_input";
import { TextInputType } from "@/types/basic_components/text_input";
import { ColorVariant } from "@/types/theme/color_variants";
import { useProfile } from "@/hooks/useProfile";

interface AddChildModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  parentId: number;
  onChildAdded: () => void;
  clubId?: number;
  groupId?: number;
}

export const AddChildModal = ({
  open,
  setOpen,
  onChildAdded,
  clubId,
  groupId,
}: AddChildModalProps) => {
  const [loginName, setLoginName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { createChild } = useProfile();

  const reset = () => {
    setLoginName("");
    setDisplayName("");
    setPassword("");
    setPasswordConfirm("");
    setError(null);
  };

  const handleSave = async (): Promise<boolean> => {
    setError(null);

    if (!loginName.trim() || !displayName.trim() || !password) {
      setError("Alle Felder müssen ausgefüllt werden.");
      return false;
    }

    if (password !== passwordConfirm) {
      setError("Die Passwörter stimmen nicht überein.");
      return false;
    }

    try {
      await createChild({
        loginName,
        displayName,
        password,
        ...(clubId ? { clubId } : {}),
        ...(groupId ? { groupId } : {}),
      });
      onChildAdded();
      reset();
      return true;
    } catch {
      setError("Kind konnte nicht erstellt werden.");
      return false;
    }
  };

  const customButtons = [
    {
      label: "Hinzufügen",
      onClick: async () => {
        const success = await handleSave();
        if (!success) setOpen(true);
      },
      hasVariantColor: true,
    },
    {
      label: "Abbrechen",
      onClick: reset,
      hasVariantColor: false,
    },
  ];

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title="Kind hinzufügen"
      colorVariant={ColorVariant.DEFAULT}
      onCancel={reset}
      customButtons={customButtons}
    >
      <div className="flex flex-col space-y-4 pt-2">
        <TextInput
          type={TextInputType.TEXT}
          title="Login Name"
          value={loginName}
          onChange={(e) => setLoginName(e.target.value)}
          placeholder="Login Name des Kindes"
        />
        <TextInput
          type={TextInputType.TEXT}
          title="Anzeigename"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Name des Kindes"
        />
        <TextInput
          type={TextInputType.PASSWORD}
          title="Passwort"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Passwort"
        />
        <TextInput
          type={TextInputType.PASSWORD}
          title="Passwort wiederholen"
          value={passwordConfirm}
          onChange={(e) => setPasswordConfirm(e.target.value)}
          placeholder="Passwort wiederholen"
          annotation={error ?? undefined}
        />
        {error && <p className="text-sm text-error">{error}</p>}
      </div>
    </Modal>
  );
};
