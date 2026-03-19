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
}

export const AddPerformanceModal = ({
  open,
  setOpen,
  onAdd,
}: AddPerformanceModalProps) => {
  const [swimStyle, setSwimStyle] = useState("");
  const [distanceM, setDistanceM] = useState<number | "">("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [seconds, setSeconds] = useState(0);
  const [milliseconds, setMilliseconds] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [isDateTimeOpen, setIsDateTimeOpen] = useState(false);

  const reset = () => {
    setSwimStyle("");
    setDistanceM("");
    setSelectedDate(undefined);
    setSeconds(0);
    setMilliseconds(0);
    setFeedback("");
  };

  const handleSubmit = () => {
    onAdd({
      swimStyle,
      distanceM: typeof distanceM === "number" ? distanceM : 0,
      date: selectedDate ? format(selectedDate, "dd.MM.yyyy") : "",
      timeMS: seconds * 1000 + milliseconds,
      feedback,
    });
    reset();
  };

  const dateTimeLabel = selectedDate
    ? `${format(selectedDate, "dd. MMMM yyyy", { locale: de })}  –  ${seconds}s ${milliseconds}ms`
    : "";

  const numberInputClass =
    "block w-full rounded-md bg-card px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary placeholder:text-gray-400 sm:text-sm/6 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500";

  return (
    <>
      <Modal
        open={open}
        setOpen={setOpen}
        title="Zeit hinzufügen"
        colorVariant={ColorVariant.DEFAULT}
        customButtons={[
          {
            label: "Hinzufügen",
            hasVariantColor: true,
            onClick: handleSubmit,
          },
          {
            label: "Abbrechen",
            hasVariantColor: false,
            onClick: reset,
          },
        ]}
      >
        <div className="flex flex-col gap-4 py-2">
          <TextInput
            placeholder="Schwimmart"
            value={swimStyle}
            onChange={(e) => setSwimStyle(e.target.value)}
          />

          <div>
            <div className="mt-2">
              <input
                type="number"
                min={0}
                value={distanceM}
                onChange={(e) =>
                  setDistanceM(
                    e.target.value === "" ? "" : Number(e.target.value),
                  )
                }
                placeholder="Distanz in Metern"
                className={numberInputClass}
              />
            </div>
          </div>

          <div>
            <div className="mt-2">
              <button
                type="button"
                onClick={() => setIsDateTimeOpen(true)}
                className={`${numberInputClass} flex items-center gap-2 text-left ${!dateTimeLabel && "text-gray-400 dark:text-gray-500"}`}
              >
                <CalendarIcon className="size-4 shrink-0" />
                {dateTimeLabel || "Zeit und Datum"}
              </button>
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
        open={isDateTimeOpen}
        onClose={() => setIsDateTimeOpen(false)}
        onConfirm={(date, s, ms) => {
          setSelectedDate(date);
          setSeconds(s);
          setMilliseconds(ms);
          setIsDateTimeOpen(false);
        }}
        initialDate={selectedDate}
        initialSeconds={seconds}
        initialMilliseconds={milliseconds}
      />
    </>
  );
};
