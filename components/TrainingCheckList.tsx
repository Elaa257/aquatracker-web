"use client";

import { useState } from "react";
import { CheckList, TrainingGroup } from "@/types/dto/TrainingGroup";
import { PencilIcon } from "@heroicons/react/16/solid";
import { EditCheckListModal } from "@/components/EditCheckListModal";
import Button from "@/components/basic/button";

export const TrainingCheckList = ({
  group,
  isTrainer,
  onGroupUpdate,
}: {
  group: TrainingGroup;
  isTrainer?: boolean;
  onGroupUpdate?: (group: TrainingGroup) => void;
}) => {
  const [editingList, setEditingList] = useState<CheckList | null>(null);

  const handleSave = (
    checkListId: number,
    updatedElements: CheckList["elements"],
  ) => {
    // TODO: connect to backend
    const updatedCheckList = (group.check_list ?? []).map((cl) =>
      cl.check_list_id === checkListId
        ? { ...cl, elements: updatedElements }
        : cl,
    );
    onGroupUpdate?.({ ...group, check_list: updatedCheckList });
  };

  return (
    <div className="space-y-3">
      {(group.check_list ?? []).map((list, index) => (
        <div className="space-y-3" key={index}>
          <div className="flex items-center justify-between">
            <h2 className="text-md font-semibold text-on-surface">
              {list.name}
            </h2>
            {isTrainer && (
              <Button
                onClick={() => setEditingList(list)}
                className="bg-transparent"
                title="Bearbeiten"
                isIconButton={true}
              >
                <PencilIcon className="h-5 w-5 text-on-surface" />
              </Button>
            )}
          </div>

          <ul className="space-y-2">
            {list.elements.length === 0 && (
              <p className="text-sm text-gray-500">
                Noch keine Einträge vorhanden
              </p>
            )}
            {list.elements.map((element, index) => (
              <li
                key={index}
                className="rounded-lg bg-surface border border-info px-2 py-2 text-sm"
              >
                {element.text}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {editingList && (
        <EditCheckListModal
          checkList={editingList}
          open={true}
          setOpen={(open) => !open && setEditingList(null)}
          onSave={(elements) => handleSave(editingList.check_list_id, elements)}
        />
      )}
    </div>
  );
};
