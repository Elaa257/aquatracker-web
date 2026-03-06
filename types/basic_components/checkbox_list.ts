import { ColorVariant } from "../theme/color_variants";

export interface CheckboxListChangeResult {
    id: number;
    value: boolean;
}

export interface CheckboxListElement {
    title?: String;
    checked: boolean;
    disabled: boolean;
}

export interface CheckboxListProps {
    title?: String;
    elements: CheckboxListElement[];
    onChange: (r: CheckboxListChangeResult) => void;
    colorVariant?: ColorVariant;
    annotation?: string; /* Can be used for error messages for example */
    highlight?: boolean;
    highlightColorVariant?: ColorVariant;
}

export const HIGHLIGHT_VARIANT_COLORS: Record<ColorVariant, { outline: string, text: string }> = {
    [ColorVariant.DEFAULT]: { outline: "outline-primary", text: "text-primary" },
    [ColorVariant.WARNING]: { outline: "outline-warning", text: "text-warning" },
    [ColorVariant.ERROR]: { outline: "outline-error", text: "text-error" },
    [ColorVariant.SUCCESS]: { outline: "outline-success", text: "text-success" },
};