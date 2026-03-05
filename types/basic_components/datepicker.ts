import { ColorVariant } from "../theme/color_variants";

export interface DatePickerProps {
    selected?: Date;
    onSelect: (d: Date) => void;
    colorVariant?: ColorVariant;
}

export const VARIANT_COLORS: Record<ColorVariant, { bg: string, text: string }> = {
    [ColorVariant.DEFAULT]: { bg: "bg-primary", text: "text-primary" },
    [ColorVariant.WARNING]: { bg: "bg-warning", text: "text-warning" },
    [ColorVariant.ERROR]: { bg: "bg-error", text: "text-error" },
    [ColorVariant.SUCCESS]: { bg: "bg-success", text: "text-success" },
};