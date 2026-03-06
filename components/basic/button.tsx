'use client'

import { ButtonProps, VARIANT_COLORS } from "@/types/basic_components/button";
import { ColorVariant } from "@/types/theme/color_variants";

export default function Button({
    children,
    colorVariant,
    className,
    isIconButton,
    ...rest
}: ButtonProps) {
    const color = VARIANT_COLORS[colorVariant ?? ColorVariant.DEFAULT];
    return (
        <button
            type="button"
            {...rest}
            className={`${isIconButton ? "aspect-square p-2 items-center" : "px-3 py-2"} cursor-pointer inline-flex justify-center rounded-md text-sm font-semibold ${colorVariant ? `${color.default} ${color.hover} text-on-color-variant` : "inset-ring inset-ring-white/5 bg-card hover:bg-card-alt text-on-surface"} ${className}`}
        >
            {children}
        </button>
    )
}