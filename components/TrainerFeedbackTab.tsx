"use client";

import { useState } from "react";
import { PlusIcon } from "@heroicons/react/20/solid";
import TextInput from "@/components/basic/text_input";
import Button from "@/components/basic/button";
import Checkbox from "@/components/basic/checkbox";
import { ColorVariant } from "@/types/theme/color_variants";
import { TrainingGoal } from "@/types/dto/TrainingGoal";
import { ChildProfile } from "@/types/dto/UserProfile";
import { toast } from "sonner";

interface TrainerFeedbackTabProps {
  selectedChild: ChildProfile | null;
  goals: TrainingGoal[];
  onAddGoal: (goal: TrainingGoal) => void;
  onToggleGoal: (goalId: number, currentStatus: boolean) => void;
}

export const TrainerFeedbackTab = ({
  selectedChild,
  goals,
  onAddGoal,
  onToggleGoal,
}: TrainerFeedbackTabProps) => {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!selectedChild) {
      toast.warning("Bitte wähle zuerst ein Gruppenmitglied aus.");
      return;
    }

    if (!text.trim()) {
      toast.warning("Bitte gib ein Trainingsziel ein.");
      return;
    }

    onAddGoal({
      id: Date.now(),
      childId: selectedChild.userId,
      description: text.trim(),
      status: false,
    });

    setText("");
  };

  return (
    <div className="w-full space-y-4 p-4 sm:p-6 min-h-[400px]">
      <div className="mt-2 flex w-full flex-col gap-2 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <TextInput
            placeholder="Trainingsziel"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <div className="flex justify-end sm:shrink-0">
          <Button
            colorVariant={ColorVariant.DEFAULT}
            isIconButton
            onClick={handleAdd}
          >
            <PlusIcon className="size-6" />
          </Button>
        </div>
      </div>

      {goals.length > 0 ? (
        <ul className="space-y-2">
          {goals.map((goal, index) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-lg border border-sky-100 bg-white px-3 py-2 text-sm"
            >
              <div className="shrink-0 pt-0.5">
                <Checkbox
                  checked={goal.status}
                  onChange={() => onToggleGoal(goal.id, goal.status)}
                  colorVariant={ColorVariant.DEFAULT}
                />
              </div>

              <div className="min-w-0 flex flex-col">
                <span
                  className={`text-sm break-words ${
                    goal.status ? "line-through text-gray-400" : "text-gray-800"
                  }`}
                >
                  {goal.description}
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-500">
          {selectedChild
            ? `Noch keine Trainingsziele für ${selectedChild.displayName} eingetragen.`
            : "Bitte wähle zuerst ein Gruppenmitglied aus."}
        </p>
      )}
    </div>
  );
};
