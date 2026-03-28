"use client";
import Modal from "./basic/modal";
import TextInput from "./basic/text_input";
import Dropdown from "./basic/dropdown";
import { useState } from "react";
import { TextInputType } from "@/types/basic_components/text_input";
import { ColorVariant } from "@/types/theme/color_variants";
import { Club } from "@/types/dto/Club";
import { useClub } from "@/hooks/useClub";

interface ClubModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  mode: "create" | "join" | "edit";
  clubData?: Club;
  clubsList?: Club[];
}

const ClubModal = ({
  open,
  setOpen,
  mode,
  clubData,
  clubsList = [],
}: ClubModalProps) => {
  const [name, setName] = useState(clubData?.name || "");
  const [email, setEmail] = useState(clubData?.email || "");
  const [phone, setPhone] = useState(clubData?.phone || "");
  const [search] = useState("");
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  // Filter clubs for join mode
  const filteredClubs = clubsList.filter((club) =>
    club.name.toLowerCase().includes(search.toLowerCase()),
  );

  const { createClub, updateClub, joinClub } = useClub();

  const handleSubmit = () => {
    if (mode === "create")
      createClub({
        name,
        email,
        phone,
      });
    if (mode === "edit" && clubData)
      updateClub(clubData.club_id, { name, email, phone });
    if (mode === "join" && selectedClub) joinClub(selectedClub.club_id);
    setOpen(false);
  };

  let modalContent;
  if (mode === "create" || mode === "edit") {
    modalContent = (
      <div className="flex flex-col gap-4">
        <TextInput
          title="Verein Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type={TextInputType.TEXT}
        />
        <TextInput
          title="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type={TextInputType.TEXT}
        />
        <TextInput
          title="Telefon"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type={TextInputType.TEXT}
        />
      </div>
    );
  } else if (mode === "join") {
    modalContent = (
      <div className="flex flex-col py-12 gap-4">
        <TextInput
          title="Ausgewählte Verein"
          disabled
          value={selectedClub ? selectedClub.name : ""}
          type={TextInputType.TEXT}
        />
        <Dropdown
          title="Verein auswählen"
          values={filteredClubs.map((club) => club.name)}
          onSelect={(i) => setSelectedClub(filteredClubs[i])}
        />
      </div>
    );
  }

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={
        mode === "create"
          ? "Verein Erstellen"
          : mode === "edit"
            ? "Verein Bearbeiten"
            : "Verein Beitreten"
      }
      onCancel={() => setOpen(false)}
      onSubmit={handleSubmit}
      cancelText="Abbrechen"
      colorVariant={ColorVariant.DEFAULT}
      submitText={
        mode === "join"
          ? "Beitreten"
          : mode === "edit"
            ? "Speichern"
            : "Erstellen"
      }
    >
      {modalContent}
    </Modal>
  );
};

export default ClubModal;
