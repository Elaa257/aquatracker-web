"use client";

import { useState } from "react";
import { CheckList, TrainingGroup } from "@/types/dto/TrainingGroup";
import { PencilIcon } from "@heroicons/react/16/solid";
import { EditCheckListModal } from "@/components/EditCheckListModal";
import Button from "@/components/basic/button";
import {
  createChecklistElement,
  updateChecklistElement,
  deleteChecklistElement,
} from "@/lib/clientApi";
import { toast } from "sonner";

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

  const handleSave = async (
    checkListId: number,
    updatedElements: CheckList["elements"],
  ) => {
    const originalElements =
      (group.check_list ?? []).find((cl) => cl.check_list_id === checkListId)
        ?.elements ?? [];

    const originalIds = new Set(
      originalElements.map((e) => e.check_list_element_id),
    );
    const updatedIds = new Set(
      updatedElements.map((e) => e.check_list_element_id),
    );

    const toDelete = originalElements.filter(
      (e) => !updatedIds.has(e.check_list_element_id),
    );
    const toCreate = updatedElements.filter(
      (e) => !originalIds.has(e.check_list_element_id),
    );
    const toUpdate = updatedElements.filter((e) => {
      if (!originalIds.has(e.check_list_element_id)) return false;
      const original = originalElements.find(
        (o) => o.check_list_element_id === e.check_list_element_id,
      );
      return original?.text !== e.text;
    });

    const updatedCheckList = (group.check_list ?? []).map((cl) =>
      cl.check_list_id === checkListId
        ? { ...cl, elements: updatedElements }
        : cl,
    );
    onGroupUpdate?.({ ...group, check_list: updatedCheckList });

    try {
      await Promise.all([
        ...toDelete.map((e) => deleteChecklistElement(e.check_list_element_id)),
        ...toCreate.map((e) => createChecklistElement(checkListId, e.text)),
        ...toUpdate.map((e) =>
          updateChecklistElement(e.check_list_element_id, e.text),
        ),
      ]);
    } catch {
      onGroupUpdate?.({ ...group });
      toast.error("Checkliste konnte nicht gespeichert werden.");
    }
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
