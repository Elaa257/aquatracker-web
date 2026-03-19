"use client";

import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import DatePicker from "@/components/basic/datepicker";
import { ColorVariant } from "@/types/theme/color_variants";
import { toast } from "sonner";

interface DateTimePickerModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (date: Date, seconds: number, milliseconds: number) => void;
  initialDate?: Date;
  initialSeconds?: number;
  initialMilliseconds?: number;
}

export const DateTimePickerModal = ({
  open,
  onClose,
  onConfirm,
  initialDate,
  initialSeconds = 0,
  initialMilliseconds = 0,
}: DateTimePickerModalProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    initialDate,
  );
  const [seconds, setSeconds] = useState<number | "">(initialSeconds ?? "");
  const [milliseconds, setMilliseconds] = useState<number | "">(
    initialMilliseconds ?? "",
  );

  const inputClass =
    "block w-full rounded-md bg-card px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary placeholder:text-gray-400 sm:text-sm/6 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500";

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="bg-surface rounded-lg shadow-xl outline outline-1 outline-gray-300 dark:outline-white/10 w-full max-w-sm">
          <div className="px-6 pt-6 pb-4">
            <DatePicker
              selected={selectedDate}
              onSelect={setSelectedDate}
              colorVariant={ColorVariant.DEFAULT}
            />

            <div className="mt-6 border-t border-gray-200 dark:border-white/10 pt-4">
              <label className="block text-sm/6 font-medium text-gray-900 dark:text-gray-100 mb-2">
                Zeit
              </label>
              <div className="flex items-center gap-2">
                <div className="flex flex-col items-center gap-1">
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
                    className={`${inputClass} w-24 text-center`}
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    s
                  </span>
                </div>
                <span className="text-gray-500 pb-4">.</span>
                <div className="flex flex-col items-center gap-1">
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
                    className={`${inputClass} w-24 text-center`}
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    ms
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-alt px-4 py-3 flex flex-row-reverse gap-3 rounded-b-lg">
            <button
              onClick={() => {
                if (!selectedDate) {
                  toast.info(
                    "Kein Datum gewählt – es wird das heutige Datum verwendet.",
                  );
                }
                onConfirm(
                  selectedDate ?? new Date(),
                  typeof seconds === "number" ? seconds : 0,
                  typeof milliseconds === "number" ? milliseconds : 0,
                );
              }}
              className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-on-color-variant shadow-xs hover:bg-primary/90 cursor-pointer"
            >
              Hinzufügen
            </button>
            <button
              onClick={onClose}
              className="rounded-md bg-card px-3 py-2 text-sm font-semibold text-gray-900 dark:text-white shadow-xs outline outline-1 outline-gray-300 dark:outline-white/10 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer"
            >
              Zurück
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};
