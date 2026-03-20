import Modal from "./basic/modal";
import TextInput from "./basic/text_input";
import Dropdown from "./basic/dropdown";
import Button from "./basic/button";
import { useState } from "react";
import { TextInputType } from "@/types/basic_components/text_input";
import { ColorVariant } from "@/types/theme/color_variants";
import { Club } from "@/types/dto/Club";

interface ClubModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  mode: "create" | "join" | "edit";
  clubData?: Club;
  clubsList?: { name: string; email: string; phone: string; club_id: number }[];
  onCreate?: (name: string, email: string, phone: string) => void;
  onJoin?: (clubId: number) => void;
  onEdit?: (name: string, email: string, phone: string) => void;
}

const ClubModal = ({
  open,
  setOpen,
  mode,
  clubData,
  clubsList = [],
  onCreate,
  onJoin,
  onEdit,
}: ClubModalProps) => {
  const [name, setName] = useState(clubData?.name || "");
  const [email, setEmail] = useState(clubData?.email || "");
  const [phone, setPhone] = useState(clubData?.phone || "");
  const [search, setSearch] = useState("");
  const [selectedClub, setSelectedClub] = useState<{ name: string; email: string; phone: string; club_id: number } | null>(null);
  // Filter clubs for join mode
  const filteredClubs = clubsList.filter((club) =>
    club.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSubmit = () => {
    if (mode === "create" && onCreate) onCreate(name, email, phone);
    if (mode === "edit" && onEdit) onEdit(name, email, phone);
    if (mode === "join" && onJoin && selectedClub) onJoin(selectedClub.club_id);
    setOpen(false);
  };

  let modalContent;
  if (mode === "create" || mode === "edit") {
    modalContent = (
      <div className="flex flex-col gap-4">
        <TextInput
          title="Club Name"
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
          title="Phone"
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
          title="Select Club"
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
          ? "Create Club"
          : mode === "edit"
            ? "Edit Club"
            : "Join Club"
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
