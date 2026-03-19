"use client";

import { useState } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxButton,
  ComboboxOptions,
} from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import Checkbox from "./checkbox";
import { MultiSelectProps } from "@/types/basic_components/multi_select";

export default function MultiSelect({
  title,
  values,
  selected = [],
  onSelect,
  searchable = true,
  openToRight = true,
}: MultiSelectProps) {
  const [query, setQuery] = useState("");

  const filtered = searchable
    ? values
        .map((v, i) => ({ value: v, index: i }))
        .filter((item) =>
          item.value.toLowerCase().includes(query.toLowerCase()),
        )
    : values.map((v, i) => ({ value: v, index: i }));

  function toggleIndex(i: number) {
    if (selected.includes(i)) {
      onSelect(selected.filter((v) => v !== i));
    } else {
      onSelect([...selected, i]);
    }
  }

  return (
    <div className="relative inline-block w-full">
      <Combobox value={selected.map((i) => values[i])} multiple>
        <div className="cursor-pointer inline-flex w-full items-center justify-between gap-x-1.5 rounded-md bg-card px-3 py-2 text-sm font-semibold shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-card-alt dark:shadow-none dark:inset-ring-white/5">
          {searchable ? (
            <ComboboxInput
              className="w-full bg-transparent outline-none"
              placeholder={
                selected.length
                  ? `${selected.length} ausgewählt`
                  : "In Liste suchen"
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              displayValue={() => ""}
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            title
          )}

          <ComboboxButton>
            <ChevronDownIcon className="size-5 text-gray-400" />
          </ComboboxButton>
        </div>

        <ComboboxOptions
          transition
          className={`
            absolute ${openToRight ? "right-0" : "left-0"} z-10 mt-2 min-w-full origin-top-right
            rounded-md shadow-lg outline-1 outline-black/5 bg-surface dark:outline-white/10
            transition
            data-closed:scale-95 data-closed:opacity-0
            data-enter:duration-100 data-enter:ease-out
            data-leave:duration-75 data-leave:ease-in
          `}
        >
          <div className="py-1">
            {filtered.map(({ value, index }) => (
              <div
                key={index}
                onClick={(e) => {
                  e.preventDefault();
                  toggleIndex(index);
                }}
                className="cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-card dark:text-gray-300 flex items-center gap-2"
              >
                <Checkbox checked={selected.includes(index)} showOnly />
                {value}
              </div>
            ))}
          </div>
        </ComboboxOptions>
      </Combobox>
    </div>
  );
}
