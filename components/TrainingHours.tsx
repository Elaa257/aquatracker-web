"use client";

import { useState } from "react";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { PencilIcon } from "@heroicons/react/16/solid";
import { EditTrainingTimesModal } from "@/components/EditTrainingTimesModal";
import { editGroup } from "@/lib/actions";

export const TrainingHours = ({
  group,
  isTrainer,
  onGroupUpdate,
}: {
  group: TrainingGroup;
  isTrainer?: boolean;
  onGroupUpdate?: (group: TrainingGroup) => void;
}) => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleSave = async (updatedGroup: TrainingGroup) => {
    // TODO: connect to backend
    onGroupUpdate?.(updatedGroup);
    await editGroup(
      updatedGroup.group_id,
      updatedGroup.name,
      updatedGroup.times,
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-md font-semibold text-gray-900">Trainingszeiten</h2>
        {isTrainer && (
          <button
            onClick={() => setModalOpen(true)}
            className="p-2 rounded hover:bg-gray-200"
            title="Bearbeiten"
          >
            <PencilIcon className="h-5 w-5 text-gray-600" />
          </button>
        )}
      </div>

      <p className="rounded-lg bg-sky-50 px-3 py-2 text-sky-800 text-sm sm:text-base">
        {group.times}
      </p>

      <EditTrainingTimesModal
        key={group.times}
        group={group}
        open={modalOpen}
        setOpen={setModalOpen}
        onSave={handleSave}
      />
    </div>
  );
};
