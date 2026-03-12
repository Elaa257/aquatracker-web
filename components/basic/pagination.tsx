"use client";

import {
  PaginationElementProps,
  PaginationProps,
} from "@/types/basic_components/pagination";
import { ColorVariant, VARIANT_COLORS } from "@/types/theme/color_variants";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";

export default function Pagination({
  min = 1,
  current,
  max,
  onChange,
  colorVariant,
}: PaginationProps) {
  const pages = getPages(min, current, max);

  return (
    <div className="flex flex-1 items-center justify-between">
      <nav
        aria-label="Pagination"
        className="isolate inline-flex -space-x-px rounded-md"
      >
        <span
          className={`${
            current === min
              ? "cursor-not-allowed"
              : "cursor-pointer hover:bg-card"
          } relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-500 inset-ring inset-ring-card`}
          onClick={() => current !== min && onChange?.(current - 1)}
        >
          <span className="sr-only">Vorherige Seite</span>
          <ChevronLeftIcon className="size-5" />
        </span>

        {pages.map((p, i) =>
          p === "..." ? (
            <span
              key={`dots-${i}`}
              className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-500 inset-ring inset-ring-card"
            >
              ...
            </span>
          ) : (
            <PaginationElement
              key={p}
              value={p}
              onClick={onChange}
              currentPage={current}
              colorVariant={colorVariant}
            />
          ),
        )}

        <span
          className={`${
            current === max
              ? "cursor-not-allowed"
              : "cursor-pointer hover:bg-card"
          } relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-500 inset-ring inset-ring-card`}
          onClick={() => current !== max && onChange?.(current + 1)}
        >
          <span className="sr-only">Nächste Seite</span>
          <ChevronRightIcon className="size-5" />
        </span>
      </nav>
    </div>
  );
}

function getPages(
  min: number,
  current: number,
  max: number,
): (number | "...")[] {
  const pages: (number | "...")[] = [];

  const left = Math.max(current - 1, min);
  const right = Math.min(current + 1, max);

  pages.push(min);

  if (left > min + 1) pages.push("...");

  for (let i = left; i <= right; i++) {
    if (i !== min && i !== max) pages.push(i);
  }

  if (right < max - 1) pages.push("...");

  if (max !== min) pages.push(max);

  return pages;
}

function PaginationElement(props: PaginationElementProps) {
  const selected = props.currentPage === props.value;
  const color = VARIANT_COLORS[props.colorVariant ?? ColorVariant.DEFAULT];

  return (
    <span
      onClick={selected ? () => {} : () => props.onClick?.(props.value)}
      className={`${
        selected
          ? color.bg + " text-on-color-variant"
          : "bg-surface hover:bg-card cursor-pointer text-gray-500"
      } relative inline-flex items-center px-4 py-2 text-sm font-semibold inset-ring inset-ring-card`}
    >
      {props.value}
    </span>
  );
}
