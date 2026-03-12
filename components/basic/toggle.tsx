"use client";

import { ToggleProps } from "@/types/basic_components/toggle";
import { ColorVariant, VARIANT_COLORS } from "@/types/theme/color_variants";

export default function Toggle(props: ToggleProps) {
  const toggled = props.toggled ?? false;
  const disabled = props.disabled ?? false;
  const color = VARIANT_COLORS[props.colorVariant ?? ColorVariant.DEFAULT];

  console.log(props);

  return (
    <div className="flex flex-row gap-2">
      <div
        className={`${color.hasCheckedBg} ${color.outline} group relative inline-flex w-11 shrink-0 rounded-full bg-card p-0.5 inset-ring inset-ring-gray-900/5 outline-offset-2 transition-colors duration-200 ease-in-out has-focus-visible:outline-2 dark:bg-white/5 dark:inset-ring-white/10`}
      >
        <span className="size-5 rounded-full bg-white shadow-xs ring-1 ring-gray-900/5 transition-transform duration-200 ease-in-out group-has-checked:translate-x-5" />
        <input
          name="setting"
          type="checkbox"
          disabled={disabled}
          checked={toggled}
          onChange={() => props.onChange?.(!toggled)}
          aria-label="Use setting"
          className="absolute inset-0 size-full appearance-none focus:outline-hidden cursor-pointer disabled:cursor-not-allowed"
        />
      </div>
      {props.title && (
        <span className="text-on-surface text-sm/6">{props.title}</span>
      )}
    </div>
  );
}
