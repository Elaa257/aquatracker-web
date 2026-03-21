"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, PlusIcon } from "@heroicons/react/20/solid";
import TextInput from "@/components/basic/text_input";
import Button from "@/components/basic/button";
import Checkbox from "@/components/basic/checkbox";
import { ColorVariant } from "@/types/theme/color_variants";
import { TrainingGoal } from "@/types/dto/TrainingGoal";
import { ChildProfile } from "@/types/dto/UserProfile";
import { toast } from "sonner";
import { DateTimePickerModal } from "@/components/DateTimePickerModal";

interface TrainerFeedbackTabProps {
  selectedChild: ChildProfile | null;
  goals: TrainingGoal[];
  onAddGoal: (goal: TrainingGoal) => void;
  onToggleGoal: (goalId: number, currentStatus: boolean) => void;
}

const inputClass =
  "block w-full rounded-md bg-card px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary placeholder:text-gray-400 sm:text-sm/6 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500";

export const TrainerFeedbackTab = ({
  selectedChild,
  goals,
  onAddGoal,
  onToggleGoal,
}: TrainerFeedbackTabProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [text, setText] = useState("");
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const handleAdd = () => {
    if (!selectedChild) {
      toast.warning("Bitte wähle zuerst ein Gruppenmitglied aus.");
      return;
    }

    if (!selectedDate) {
      toast.warning("Bitte wähle ein Datum aus.");
      return;
    }

    if (!text.trim()) {
      toast.warning("Bitte gib einen Feedback-Text ein.");
      return;
    }

    onAddGoal({
      id: Date.now(),
      childId: selectedChild.userId,
      description: text.trim(),
      endDate: format(selectedDate, "dd.MM.yyyy"),
      status: false,
    });

    setSelectedDate(undefined);
    setText("");
  };

  return (
    <div className="w-full space-y-4 p-4 sm:p-6 min-h-[400px]">
      <div className="mt-2 flex w-full flex-col gap-2 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={() => setIsDatePickerOpen(true)}
          className={`${inputClass} flex items-center gap-2 text-left sm:w-40 sm:shrink-0 ${
            !selectedDate ? "text-gray-400 dark:text-gray-500" : ""
          }`}
        >
          <CalendarIcon className="size-4 shrink-0" />
          <span className="truncate">
            {selectedDate ? format(selectedDate, "dd.MM.yyyy") : "Datum"}
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <TextInput
            placeholder="Feedback-Text"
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
          {goals.map((goal) => (
            <li
              key={goal.id}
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
                <span className="text-xs text-gray-500">
                  Ziel bis: {goal.endDate}
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-500">
          {selectedChild
            ? `Noch kein Feedback für ${selectedChild.display_name} eingetragen.`
            : "Bitte wähle zuerst ein Gruppenmitglied aus."}
        </p>
      )}

      <DateTimePickerModal
        open={isDatePickerOpen}
        onClose={() => setIsDatePickerOpen(false)}
        onConfirm={(date) => {
          setSelectedDate(date);
          setIsDatePickerOpen(false);
        }}
        initialDate={selectedDate}
        showTime={false}
      />
    </div>
  );
};
