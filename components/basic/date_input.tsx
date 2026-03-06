'use client'

import { DateInputProps } from "@/types/basic_components/date_input";
import { HIGHLIGHT_VARIANT_COLORS, TextInputProps, TextInputType } from "@/types/basic_components/text_input";
import { ColorVariant } from "@/types/theme/color_variants";
import { DetailedHTMLProps, InputHTMLAttributes, useEffect, useRef, useState } from "react";
import DatePicker from "./datepicker";

export default function DateInput({
    title,
    annotation,
    highlight,
    highlightColorVariant,
    datePickerColorVariant,
    ...rest
}: DateInputProps) {
    const [datePickerOpen, setDatePickerOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const highlightColor = HIGHLIGHT_VARIANT_COLORS[highlightColorVariant ?? ColorVariant.ERROR];
    const inputRef = useRef<HTMLInputElement>(null);

    const showDatePicker = (e: React.ChangeEvent<HTMLInputElement> | React.MouseEvent<HTMLInputElement>) => {
        e.preventDefault();
        setDatePickerOpen(true);
    };

    const formatDate = (date?: Date) => {
        if (!date) return "";

        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const d = String(date.getDate()).padStart(2, "0");

        return `${y}-${m}-${d}`;
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setDatePickerOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div ref={wrapperRef} className="relative">
            {title && <label htmlFor="email" className={`block text-sm/6 font-medium ${highlight ? highlightColor.text : "text-gray-900 dark:text-gray-100"}`}>
                {title}
            </label>}
            <div className="relative">
                <div className="mt-2">
                    <input
                        {...rest}
                        ref={inputRef}
                        value={formatDate(selectedDate)}
                        type="date"
                        onClick={(e) => e.preventDefault()}
                        onFocus={showDatePicker}
                        onChange={(e) => setSelectedDate(new Date(e.target.value))}
                        className={`${highlight ? highlightColor.outline + " outline-2 -outline-offset-2" : "dark:outline-white/10 outline-gray-300 cursor-pointer focus:outline-2 focus:-outline-offset-2 focus:outline-primary"} block w-full rounded-md bg-card px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 placeholder:text-gray-400 sm:text-sm/6 dark:text-white dark:placeholder:text-gray-500`}
                    />
                    {annotation && <small className={`text-xs ${highlight ? highlightColor.text : "text-gray-900 dark:text-gray-100"}`}>
                        {annotation}
                    </small>}
                </div>
                <div onClick={() => inputRef.current?.focus()} className={datePickerOpen ? "absolute top-13 left-0 flex bg-surface p-5 dark:outline-white/10 outline-gray-300 outline-1 rounded-md" : "hidden"}>
                    <DatePicker selected={selectedDate} onSelect={setSelectedDate} colorVariant={datePickerColorVariant}></DatePicker>
                </div>
            </div>
        </div>
    )
}