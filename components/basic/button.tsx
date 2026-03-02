import { ButtonProps, VARIANT_COLORS } from "@/types/basic_components/button";
import { ColorVariant } from "@/types/theme/color_variants";

export default function Button({
    children,
    colorVariant,
    className,
    ...rest
}: ButtonProps) {
    const color = VARIANT_COLORS[colorVariant ?? ColorVariant.DEFAULT];
    return (
        <button
            type="button"
            {...rest}
            className={`inline-flex justify-center rounded-md px-3 py-2 text-sm font-semibold ${colorVariant ? `${color.default} ${color.hover} text-on-color-variant` : "inset-ring inset-ring-white/5 bg-card hover:bg-card-alt text-on-surface"} ${className}`}
        >
            {children}
        </button>
    )
}