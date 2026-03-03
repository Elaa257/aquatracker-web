import { PaginationElementProps, PaginationProps, VARIANT_COLORS } from '@/types/basic_components/pagination'
import { ColorVariant } from '@/types/theme/color_variants';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid'

export default function Pagination({ min, current, max, onChange }: PaginationProps) {
  min = min ?? 1;
  const displayMiddlePart = current > min + 1 && current < max - 1;
  return (
    <div className="flex flex-1 items-center justify-between">
      <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md">
        <span
          className={`${min == current ? "cursor-not-allowed" : "cursor-pointer hover:bg-card"} relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-500 inset-ring inset-ring-card focus:z-20 focus:outline-offset-0`}
          onClick={min == current ? () => { } : () => onChange?.(current - 1)}
        >
          <span className="sr-only">Vorherige Seite</span>
          <ChevronLeftIcon aria-hidden="true" className="size-5" />
        </span>
        <PaginationElement value={min} onClick={onChange} currentPage={current} />
        {displayMiddlePart ||
          <>
            <PaginationElement value={min + 1} onClick={onChange} currentPage={current} />
            <PaginationElement value={min + 2} onClick={onChange} currentPage={current} />
          </>
        }
        <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-500 inset-ring inset-ring-card focus:outline-offset-0">
          ...
        </span>
        {displayMiddlePart &&
          <>
            <PaginationElement value={current - 1} onClick={onChange} currentPage={current} />
            <PaginationElement value={current} onClick={onChange} currentPage={current} />
            <PaginationElement value={current + 1} onClick={onChange} currentPage={current} />
            <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-500 inset-ring inset-ring-card focus:outline-offset-0">
              ...
            </span>
          </>
        }
        {displayMiddlePart ||
          <>
            <PaginationElement value={max - 2} onClick={onChange} currentPage={current} />
            <PaginationElement value={max - 1} onClick={onChange} currentPage={current} />
          </>
        }
        <PaginationElement value={max} onClick={onChange} currentPage={current} />
        <span
          className={`${max == current ? "cursor-not-allowed" : "cursor-pointer hover:bg-card"} relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-500 inset-ring inset-ring-card focus:z-20 focus:outline-offset-0`}
          onClick={max == current ? () => { } : () => onChange?.(current + 1)}
        >
          <span className="sr-only">Nächste Seite</span>
          <ChevronRightIcon aria-hidden="true" className="size-5" />
        </span>
      </nav>
    </div>
  )
}

function PaginationElement(props: PaginationElementProps) {
  const selected = props.currentPage == props.value;
  const color = VARIANT_COLORS[props.colorVariant ?? ColorVariant.DEFAULT];

  return (
    <span
      onClick={selected ? () => { } : () => props.onClick?.(props.value)}
      className={`${selected ? color.selectedBg + " text-on-color-variant" : "bg-surface hover:bg-card cursor-pointer text-gray-500"} relative inline-flex items-center px-4 py-2 text-sm font-semibold inset-ring inset-ring-card focus:z-20 focus:outline-offset-0`}
    >
      {props.value}
    </span>
  )
}