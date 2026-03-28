"use client";

import { useState } from "react";
import Modal from "@/components/basic/modal";
import Button from "@/components/basic/button";
import { CheckList, CheckListElement } from "@/types/dto/TrainingGroup";
import { ColorVariant } from "@/types/theme/color_variants";
import { PlusIcon, XMarkIcon } from "@heroicons/react/16/solid";

export const EditCheckListModal = ({
  checkList,
  open,
  setOpen,
  onSave,
}: {
  checkList: CheckList;
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (updatedElements: CheckListElement[]) => void;
}) => {
  const [elements, setElements] = useState<CheckListElement[]>(
    checkList.elements,
  );

  const handleTextChange = (index: number, text: string) => {
    setElements((prev) =>
      prev.map((el, i) => (i === index ? { ...el, text } : el)),
    );
  };

  const handleAdd = () => {
    const newId = Date.now();
    setElements((prev) => [
      ...prev,
      { check_list_id: newId, check_list_element_id: newId, text: "" },
    ]);
  };

  const handleRemove = (index: number) => {
    setElements((prev) => prev.filter((_, i) => i !== index));
  };

  /*TODO: use our components*/
  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={`"${checkList.name}" bearbeiten`}
      onSubmit={() => onSave(elements)}
      submitText="Speichern"
      cancelText="Abbrechen"
      colorVariant={ColorVariant.DEFAULT}
    >
      <div className="flex flex-col gap-2 mt-2">
        {elements.map((el, index) => (
          <div key={el.check_list_id} className="flex items-center gap-2">
            <input
              type="text"
              value={el.text}
              onChange={(e) => handleTextChange(index, e.target.value)}
              className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <Button isIconButton onClick={() => handleRemove(index)}>
              <XMarkIcon className="h-4 w-4" />
            </Button>
          </div>
        ))}
        <Button onClick={handleAdd} className="mt-1 w-full">
          <PlusIcon className="h-4 w-4 mr-1" />
          Hinzufügen
        </Button>
      </div>
    </Modal>
  );
};
