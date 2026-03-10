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