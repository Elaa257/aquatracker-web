import Modal from "./basic/modal";
import TextInput from "./basic/text_input";
import { useState } from "react";
import { ColorVariant } from "@/types/theme/color_variants";
import { TextInputType } from "@/types/basic_components/text_input";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { toast } from "sonner";
import { TrashIcon } from "@heroicons/react/20/solid";
import { useGroup } from "@/hooks/useGroup";
import { useRouter } from "next/navigation";
import { useProfile } from "@/hooks/useProfile";

interface GroupModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  mode: "create" | "edit";
  groupData: TrainingGroup | null;
}

const WEEKDAYS = [
  "Montag",
  "Dienstag",
  "Mittwoch",
  "Donnerstag",
  "Freitag",
  "Samstag",
  "Sonntag",
];

const GroupModal = ({ open, setOpen, mode, groupData }: GroupModalProps) => {
  const router = useRouter();
  const { createGroup, updateGroup } = useGroup();
  const [name, setName] = useState(groupData?.name || "");
  const [times, setTimes] = useState(() => {
    /*const match = groupData?.times.match(
      // todo rework
      ///^(\w+),\s*(\d{1,2}:\d{2})\s*Uhr\s*-\s*(\d{1,2}:\d{2})\s*Uhr$/,
    );*/
    return {
      weekday: "", //match?.[1] ?? WEEKDAYS[0],
      from: "", //match?.[2] ?? "",
      to: "", //match?.[3] ?? "",
    };
  });

  const { profile } = useProfile();

  const handleSubmit = async () => {
    if (times.from >= times.to) {
      toast.error("Die Endzeit muss nach der Startzeit liegen");
      setOpen(true);
      return;
    }
    const timeStr = `${times.weekday}, ${times.from} Uhr - ${times.to} Uhr`;
    if (mode === "create" && profile) {
      await createGroup({ name, times: timeStr, trainer_id: profile.userId! });
      router.refresh();
    }
    if (mode === "edit" && groupData && profile)
      updateGroup(groupData.group_id, {
        name,
        times: timeStr,
        trainer_id: profile.userId!,
      });
    setOpen(false);
  };

  let modalContent;
  if (mode === "create") {
    modalContent = (
      <div className="flex flex-col gap-4">
        <TextInput
          title="Gruppenname"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type={TextInputType.TEXT}
        />
        <div className="flex flex-col gap-2">
          <span className="text-sm text-on-surface">Trainingszeit</span>
          <div className="flex flex-row gap-2">
            <select
              value={times.weekday}
              onChange={(e) =>
                setTimes((prev) => ({ ...prev, weekday: e.target.value }))
              }
              className="rounded border border-outline bg-card px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {WEEKDAYS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
            <input
              type="time"
              value={times.from}
              onChange={(e) =>
                setTimes((prev) => ({ ...prev, from: e.target.value }))
              }
              className="rounded border border-outline bg-card px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <span className="text-sm text-on-surface">bis</span>
            <input
              type="time"
              value={times.to}
              onChange={(e) =>
                setTimes((prev) => ({ ...prev, to: e.target.value }))
              }
              className="rounded border border-outline bg-card px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </div>
    );
  } else if (mode === "edit") {
    modalContent = (
      <div className="flex flex-col gap-4">
        <TextInput
          title="Gruppenname"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type={TextInputType.TEXT}
        />
        <div className="flex flex-col gap-2">
          <span className="text-sm text-on-surface">Trainingszeit</span>
          <div className="flex flex-row gap-2">
            <select
              value={times.weekday}
              onChange={(e) =>
                setTimes((prev) => ({ ...prev, weekday: e.target.value }))
              }
              className="rounded border border-outline bg-card px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {WEEKDAYS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
            <input
              type="time"
              value={times.from}
              onChange={(e) =>
                setTimes((prev) => ({ ...prev, from: e.target.value }))
              }
              className="rounded border border-outline bg-card px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <span className="text-sm text-on-surface">bis</span>
            <input
              type="time"
              value={times.to}
              onChange={(e) =>
                setTimes((prev) => ({ ...prev, to: e.target.value }))
              }
              className="rounded border border-outline bg-card px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
        {groupData?.members && groupData.members.length > 0 && (
          <div className="flex flex-col gap-2 mt-4">
            <span className="text-sm text-on-surface font-semibold">
              Mitglieder
            </span>
            <ul className="list-disc list-inside text-on-surface text-sm">
              {groupData.members.map((member) => (
                <li key={member.user_id} className="flex flex-row gap-2">
                  <span>{member.display_name}</span>
                  <button
                    onClick={() =>
                      // TODO: implement member removal
                      toast("Mitglied entfernen: " + member.display_name)
                    }
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    <TrashIcon className="h-4 w-4" color="red" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={mode === "create" ? "Gruppe erstellen" : "Gruppe bearbeiten"}
      onCancel={() => setOpen(false)}
      onSubmit={handleSubmit}
      cancelText="Abbrechen"
      submitText={mode === "edit" ? "Speichern" : "Erstellen"}
      colorVariant={ColorVariant.DEFAULT}
    >
      {modalContent}
    </Modal>
  );
};

export default GroupModal;
