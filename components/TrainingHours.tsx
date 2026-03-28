"use client";

import { useState } from "react";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { PencilIcon } from "@heroicons/react/16/solid";
import { EditTrainingTimesModal } from "@/components/EditTrainingTimesModal";
import Button from "@/components/basic/button";
import { useGroup } from "@/hooks/useGroup";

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
  const { updateGroup, loading } = useGroup();

  const handleSave = async  (updatedGroup: TrainingGroup) => {
    // TODO: connect to backend
    onGroupUpdate?.(updatedGroup);
    await updateGroup(group.group_id, {
      name: updatedGroup.name,
      times: updatedGroup.times,
      trainer_id: updatedGroup.trainer.user_id,
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-md font-semibold text-on-surface">
          Trainingszeiten
        </h2>
        {isTrainer && (
          <Button
            onClick={() => setModalOpen(true)}
            className="bg-transparent"
            title="Bearbeiten"
            isIconButton={true}
          >
            <PencilIcon className="h-5 w-5 text-on-surface" />
          </Button>
        )}
      </div>

      <p className="rounded-lg bg-info text-on-info px-3 py-2  text-sm sm:text-base">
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
