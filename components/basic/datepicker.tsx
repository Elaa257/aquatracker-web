'use client'

import { useState } from "react"
import {
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    addDays,
    format,
    isSameMonth,
    isSameDay,
} from "date-fns"
import { de } from "date-fns/locale";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid"
import { DatePickerProps, VARIANT_COLORS } from "@/types/basic_components/datepicker"
import { ColorVariant } from "@/types/theme/color_variants";

export default function DatePicker(props: DatePickerProps) {
    const color = VARIANT_COLORS[props.colorVariant ?? ColorVariant.DEFAULT];
    const [currentMonth, setCurrentMonth] = useState(new Date())

    const monthStart = startOfMonth(currentMonth)
    const monthEnd = endOfMonth(monthStart)

    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 })
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 })

    const today = new Date()

    const days = []
    let day = startDate

    while (day <= endDate) {
        days.push(day)
        day = addDays(day, 1)
    }

    return (
        <div>
            <div className="w-full">
                <div className="flex items-center">
                    <h2 className="flex-auto text-sm font-semibold text-gray-900 dark:text-white">
                        {format(currentMonth, "MMMM yyyy", { locale: de })}
                    </h2>

                    <button
                        onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                        className="-my-1.5 flex flex-none items-center justify-center p-1.5 text-gray-400 hover:text-gray-500 dark:hover:text-white cursor-pointer"
                    >
                        <ChevronLeftIcon className="size-5" />
                    </button>

                    <button
                        onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                        className="-my-1.5 ml-2 flex flex-none items-center justify-center p-1.5 text-gray-400 hover:text-gray-500 dark:hover:text-white cursor-pointer"
                    >
                        <ChevronRightIcon className="size-5" />
                    </button>
                </div>

                <div className="mt-10 grid grid-cols-7 text-center text-xs text-gray-500 dark:text-gray-400">
                    <div>M</div>
                    <div>D</div>
                    <div>M</div>
                    <div>D</div>
                    <div>F</div>
                    <div>S</div>
                    <div>S</div>
                </div>

                <div className="mt-2 grid grid-cols-7 text-sm">
                    {days.map((day, i) => {
                        const isToday = isSameDay(day, today)
                        const isSelected = props.selected && isSameDay(day, props.selected)
                        const isCurrentMonth = isSameMonth(day, monthStart)

                        return (
                            <div
                                key={i}
                                className="py-2 border-t border-gray-200 dark:border-white/10"
                            >
                                <button
                                    onClick={() => props.onSelect?.(day)}
                                    className={`
                                        mx-auto flex size-8 items-center justify-center rounded-full cursor-pointer
                                        ${isSelected
                                            ? color.bg + " text-on-color-variant font-semibold"
                                            : isToday
                                                ? color.text + " font-semibold"
                                                : isCurrentMonth
                                                    ? "text-gray-900 dark:text-white"
                                                    : "text-gray-400 dark:text-gray-500"
                                        }
                                    ${!isSelected ? "hover:bg-gray-200 dark:hover:bg-white/10" : ""}
                                    `}
                                >
                                    <time>{format(day, "d")}</time>
                                </button>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}