"use client";

import { useState } from "react";
import Modal from "@/components/basic/modal";
import TextInput from "@/components/basic/text_input";
import TextArea from "@/components/basic/textarea";
import { ColorVariant } from "@/types/theme/color_variants";
import { format } from "date-fns";
import { de } from "date-fns/locale";
import { DateTimePickerModal } from "@/components/DateTimePickerModal";
import { CalendarIcon } from "@heroicons/react/20/solid";
import { toast } from "sonner";

export interface AddPerformanceFormData {
  swimStyle: string;
  distanceM: number;
  date: string;
  timeMS: number;
  feedback: string;
}

interface AddPerformanceModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  onAdd: (data: AddPerformanceFormData) => void;
  gruppe?: string;
  kind?: string;
}

export const AddPerformanceModal = ({
  open,
  setOpen,
  onAdd,
  gruppe,
  kind,
}: AddPerformanceModalProps) => {
  const [swimStyle, setSwimStyle] = useState("");
  const [distanceM, setDistanceM] = useState<number | "">("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [seconds, setSeconds] = useState<number | "">("");
  const [milliseconds, setMilliseconds] = useState<number | "">("");
  const [feedback, setFeedback] = useState("");
  const [isDateOpen, setIsDateOpen] = useState(false);

  const reset = () => {
    setSwimStyle("");
    setDistanceM("");
    setSelectedDate(undefined);
    setSeconds("");
    setMilliseconds("");
    setFeedback("");
  };

  const handleSubmit = () => {
    if (!swimStyle) return toast.error("Bitte Schwimmart eingeben.");
    if (distanceM === "") return toast.error("Bitte Distanz eingeben.");
    if (!selectedDate) return toast.error("Bitte Datum auswählen.");
    if (seconds === "" && milliseconds === "")
      return toast.error("Bitte Zeit eingeben.");
    onAdd({
      swimStyle,
      distanceM: typeof distanceM === "number" ? distanceM : 0,
      date: format(selectedDate, "yyyy-MM-dd"),
      timeMS:
        (typeof seconds === "number" ? seconds : 0) * 1000 +
        (typeof milliseconds === "number" ? milliseconds : 0),
      feedback,
    });
    reset();
    setOpen(false);
  };

  const dateLabel = selectedDate
    ? format(selectedDate, "dd. MMMM yyyy", { locale: de })
    : "";

  const numberInputClass =
    "block w-full rounded-md bg-card px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary placeholder:text-gray-400 sm:text-sm/6 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500";

  const displayFieldClass =
    "block w-full rounded-md bg-card/50 px-3 py-1.5 text-sm text-gray-500 dark:text-gray-400 outline-1 -outline-offset-1 outline-gray-200 dark:outline-white/5";

  return (
    <>
      <Modal
        open={open}
        setOpen={setOpen}
        title="Zeit hinzufügen"
        colorVariant={ColorVariant.DEFAULT}
        onSubmit={handleSubmit}
        autoCloseOnSubmit={false}
        submitText="Hinzufügen"
        cancelText="Abbrechen"
        onCancel={reset}
      >
        <div className="flex flex-col gap-4 py-2">
          {(gruppe || kind) && (
            <div className="flex gap-2">
              {gruppe && <div className={displayFieldClass}>{gruppe}</div>}
              {kind && <div className={displayFieldClass}>{kind}</div>}
            </div>
          )}

          <TextInput
            placeholder="Schwimmart"
            value={swimStyle}
            onChange={(e) => setSwimStyle(e.target.value)}
          />

          <input
            type="number"
            min={0}
            value={distanceM}
            onChange={(e) =>
              setDistanceM(e.target.value === "" ? "" : Number(e.target.value))
            }
            placeholder="Distanz in Metern"
            className={numberInputClass}
          />

          <button
            type="button"
            onClick={() => setIsDateOpen(true)}
            className={`${numberInputClass} flex items-center gap-2 text-left ${!dateLabel && "text-gray-400 dark:text-gray-500"}`}
          >
            <CalendarIcon className="size-4 shrink-0" />
            {dateLabel || "Datum"}
          </button>

          <div className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1 flex-1">
              <input
                type="number"
                min={0}
                value={seconds}
                onChange={(e) =>
                  setSeconds(
                    e.target.value === "" ? "" : Number(e.target.value),
                  )
                }
                placeholder="0"
                className={`${numberInputClass} text-center`}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                s
              </span>
            </div>
            <span className="text-gray-500 pb-4">.</span>
            <div className="flex flex-col items-center gap-1 flex-1">
              <input
                type="number"
                min={0}
                max={999}
                value={milliseconds}
                onChange={(e) =>
                  setMilliseconds(
                    e.target.value === "" ? "" : Number(e.target.value),
                  )
                }
                placeholder="0"
                className={`${numberInputClass} text-center`}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                ms
              </span>
            </div>
          </div>

          <TextArea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Feedback"
            rows={3}
          />
        </div>
      </Modal>

      <DateTimePickerModal
        open={isDateOpen}
        onClose={() => setIsDateOpen(false)}
        onConfirm={(date) => {
          setSelectedDate(date);
          setIsDateOpen(false);
        }}
        initialDate={selectedDate}
        showTime={false}
      />
    </>
  );
};
