import Modal from "./basic/modal";
import TextInput from "./basic/text_input";
import Button from "./basic/button";
import { useState } from "react";
import { ColorVariant } from "@/types/theme/color_variants";
import { TextInputType } from "@/types/basic_components/text_input";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { toast } from "sonner";

interface GroupModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  mode: "create" | "edit";
  groupData?: TrainingGroup;
  onCreate?: (name: string, times: string) => void;
  onEdit?: (name: string, times: string) => void;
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

const GroupModal = ({
  open,
  setOpen,
  mode,
  groupData,
  onCreate,
  onEdit,
}: GroupModalProps) => {
  const [name, setName] = useState(groupData?.name || "");
  const [times, setTimes] = useState(() => {
    const match = groupData?.times.match(
      /^(\w+),\s*(\d{1,2}:\d{2})\s*Uhr\s*-\s*(\d{1,2}:\d{2})\s*Uhr$/,
    );
    console.log("Parsed times:", match);
    return {
      weekday: match?.[1] ?? WEEKDAYS[0],
      from: match?.[2] ?? "",
      to: match?.[3] ?? "",
    };
  });

  const handleSave = () => {};
  const handleSubmit = () => {
    if (times.from >= times.to) {
      toast.error("Die Endzeit muss nach der Startzeit liegen");
      setOpen(true);
      return;
    }
    const timeStr = `${times.weekday}, ${times.from} Uhr - ${times.to} Uhr`;
    if (mode === "create" && onCreate) onCreate(name, timeStr);
    if (mode === "edit" && onEdit) onEdit(name, timeStr);
    setOpen(false);
  };

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={mode === "create" ? "Gruppe erstellen" : "Gruppe bearbeiten"}
      onCancel={() => setOpen(false)}
      onSubmit={handleSubmit}
      cancelText="Abbrechen"
      submitText={mode === "edit" ? "Speichern" : "Erstellen"}
    >
      <div className="flex flex-col gap-4">
        <TextInput
          title="Gruppenname"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type={TextInputType.TEXT}
        />

        <div className="flex flex-col gap-3 mt-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Wochentag
            </label>
            <select
              value={times.weekday}
              onChange={(e) =>
                setTimes((t) => ({ ...t, weekday: e.target.value }))
              }
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              {WEEKDAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Von
              </label>
              <input
                type="time"
                value={times.from}
                onChange={(e) =>
                  setTimes((t) => ({ ...t, from: e.target.value }))
                }
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bis
              </label>
              <input
                type="time"
                value={times.to}
                onChange={(e) =>
                  setTimes((t) => ({ ...t, to: e.target.value }))
                }
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default GroupModal;
