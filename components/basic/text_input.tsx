"use client";

import { useId } from "react";
import {
  TextInputProps,
  TextInputType,
} from "@/types/basic_components/text_input";
import { ColorVariant, VARIANT_COLORS } from "@/types/theme/color_variants";

export default function TextInput({
  type,
  title,
  annotation,
  highlight,
  highlightColorVariant,
  ...rest
}: TextInputProps) {
  const id = useId();
  const typeString = type ? type.toString() : TextInputType.TEXT.toString();
  const valueProps = "value" in rest ? { value: rest.value ?? "" } : {};
  const highlightColor =
    VARIANT_COLORS[highlightColorVariant ?? ColorVariant.ERROR];

  return (
    <div className="w-full">
      {title && (
        <label
          htmlFor={id}
          className={`block text-sm/6 font-medium ${highlight ? highlightColor.text : "text-gray-900 dark:text-gray-100"}`}
        >
          {title}
        </label>
      )}
      <div className={title ? "mt-2" : undefined}>
        <input
          id={id}
          {...rest}
          {...valueProps}
          type={typeString}
          className={`${highlight ? highlightColor.outline + " outline-2 -outline-offset-2" : "dark:outline-white/10 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary"} block w-full rounded-md bg-card px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 placeholder:text-gray-400 sm:text-sm/6 dark:text-white dark:placeholder:text-gray-500`}
        />
        {annotation && (
          <small
            className={`text-xs ${highlight ? highlightColor.text : "text-gray-900 dark:text-gray-100"}`}
          >
            {annotation}
          </small>
        )}
      </div>
    </div>
  );
}
