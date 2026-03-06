import { ReactNode } from "react";
import { ColorVariant } from "../theme/color_variants";

export interface DateInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    title?: string;
    annotation?: string; /* Can be used for error messages for example */
    highlight?: boolean;
    highlightColorVariant?: ColorVariant;
    datePickerColorVariant?: ColorVariant;
}

export const HIGHLIGHT_VARIANT_COLORS: Record<ColorVariant, { outline: string, text: string }> = {
    [ColorVariant.DEFAULT]: { outline: "outline-primary", text: "text-primary" },
    [ColorVariant.WARNING]: { outline: "outline-warning", text: "text-warning" },
    [ColorVariant.ERROR]: { outline: "outline-error", text: "text-error" },
    [ColorVariant.SUCCESS]: { outline: "outline-success", text: "text-success" },
};