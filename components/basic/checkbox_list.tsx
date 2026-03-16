"use client";

import { CheckboxListProps } from "@/types/basic_components/checkbox_list";
import { ColorVariant, VARIANT_COLORS } from "@/types/theme/color_variants";
import Checkbox from "./checkbox";

export default function CheckboxList(props: CheckboxListProps) {
  const highlightColor =
    VARIANT_COLORS[props.highlightColorVariant ?? ColorVariant.ERROR];

  return (
    <div>
      {props.title && (
        <label
          htmlFor="email"
          className={`block text-sm/6 font-medium ${props.highlight ? highlightColor.text : "text-gray-900 dark:text-gray-100"}`}
        >
          {props.title}
        </label>
      )}
      <div
        className={`${props.highlight ? highlightColor.outline + " outline-2 -outline-offset-2" : "dark:outline-white/10 outline-gray-300 outline-1 -outline-offset-1"} flex flex-col gap-2 rounded-md p-5 mt-2`}
      >
        {props.elements.map((element, i) => (
          <div key={i} className="flex flex-row gap-2 items-center w-full">
            <Checkbox
              checked={element.checked}
              disabled={element.disabled}
              showOnly={element.showOnly}
              onChange={() =>
                props.onChange({ id: i, value: !element.checked })
              }
            />
            <span className="grow">{element.title}</span>
          </div>
        ))}
      </div>
      {props.annotation && (
        <small
          className={`text-xs ${props.highlight ? highlightColor.text : "text-gray-900 dark:text-gray-100"}`}
        >
          {props.annotation}
        </small>
      )}
    </div>
  );
}
