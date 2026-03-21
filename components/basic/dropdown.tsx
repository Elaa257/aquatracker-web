"use client";

import { DropdownProps } from "@/types/basic_components/dropdown";
import { ColorVariant, VARIANT_COLORS } from "@/types/theme/color_variants";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

export default function Dropdown({
  color = ColorVariant.DEFAULT,
  ...props
}: DropdownProps) {
  const defaultColor = VARIANT_COLORS[color];
  return (
    <Menu as="div" className="relative inline-block w-full">
      <MenuButton
        className={`cursor-pointer inline-flex w-full justify-center gap-x-1.5 rounded-md  px-3 py-2 text-sm font-semibold shadow-xs inset-ring-1 inset-ring-gray-300 dark:shadow-none dark:inset-ring-white/5 ${defaultColor.bg} hover:${defaultColor.hoverBgLight} text-white`}
      >
        {props.title}
        <ChevronDownIcon
          aria-hidden="true"
          className="-mr-1 size-5 text-gray-400"
        />
      </MenuButton>

      <MenuItems
        transition
        className={`absolute ${props.openToRight ? "left-0" : "right-0"} z-10 mt-2 min-w-full origin-top-right rounded-md shadow-lg outline-1 outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in dark:shadow-none dark:-outline-offset-1 dark:outline-white/10 bg-surface`}
      >
        <div className="py-1">
          {props.values.map((value, i) => (
            <MenuItem key={i}>
              <span
                onClick={() => props.onSelect(i)}
                className="cursor-pointer block px-4 py-2 text-sm text-gray-700 data-focus:bg-card data-focus:text-gray-900 data-focus:outline-hidden dark:text-gray-300 dark:data-focus:text-white"
              >
                {value}
              </span>
            </MenuItem>
          ))}
        </div>
      </MenuItems>
    </Menu>
  );
}
