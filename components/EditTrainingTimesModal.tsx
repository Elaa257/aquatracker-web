"use client";

import { useState } from "react";
import { toast } from "sonner";
import Modal from "@/components/basic/modal";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { ColorVariant } from "@/types/theme/color_variants";

const WEEKDAYS = [
  "Montag",
  "Dienstag",
  "Mittwoch",
  "Donnerstag",
  "Freitag",
  "Samstag",
  "Sonntag",
];

export const EditTrainingTimesModal = ({
  group,
  open,
  setOpen,
  onSave,
}: {
  group: TrainingGroup;
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (updatedGroup: TrainingGroup) => void;
}) => {
  const [times, setTimes] = useState(() => {
    // todo
    /*const match = group.times.match(
      /^(\w+),\s*(\d{1,2}:\d{2})\s*Uhr\s*-\s*(\d{1,2}:\d{2})\s*Uhr$/,
    );*/
    return {
      weekday: "", //match?.[1] ?? "",
      from: "", //match?.[2] ?? "",
      to: "", //match?.[3] ?? "",
    };
  });

  const handleSave = () => {
    if (times.from >= times.to) {
      toast.error("Die Endzeit muss nach der Startzeit liegen");
      setOpen(true);
      return;
    }
    onSave({
      ...group,
      times: `${times.weekday}, ${times.from} Uhr - ${times.to} Uhr`,
    });
  };

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title="Trainingszeiten bearbeiten"
      onSubmit={handleSave}
      submitText="Speichern"
      cancelText="Abbrechen"
      colorVariant={ColorVariant.DEFAULT}
    >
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
              onChange={(e) => setTimes((t) => ({ ...t, to: e.target.value }))}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};
