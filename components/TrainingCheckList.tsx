"use client";

import { useState } from "react";
import { CheckList, TrainingGroup } from "@/types/dto/TrainingGroup";
import { PencilIcon } from "@heroicons/react/16/solid";
import { EditCheckListModal } from "@/components/EditCheckListModal";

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
    const updatedCheckList = group.check_list.map((cl) =>
      cl.check_list_id === checkListId
        ? { ...cl, elements: updatedElements }
        : cl,
    );
    onGroupUpdate?.({ ...group, check_list: updatedCheckList });
  };

  return (
    <div className="space-y-3">
      {group !== null &&
        group.check_list.map((list, index) => (
          <div className="space-y-3" key={index}>
            <div className="flex items-center justify-between">
              <h2 className="text-md font-semibold text-gray-900">
                {list.name}
              </h2>
              {isTrainer && (
                <button
                  onClick={() => setEditingList(list)}
                  className="p-2 rounded hover:bg-gray-200"
                  title="Bearbeiten"
                >
                  <PencilIcon className="h-5 w-5 text-gray-600" />
                </button>
              )}
            </div>

            <ul className="space-y-2">
              {list.elements.map((element, index) => (
                <li
                  key={index}
                  className="rounded-lg bg-white border border-sky-100 px-2 py-2 text-sm"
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
