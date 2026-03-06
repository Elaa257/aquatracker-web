import { ReactNode } from "react";
import { ColorVariant } from "../theme/color_variants";

export enum TextInputType {
    TEXT = "text",
    EMAIL = "email",
    PASSWORD = "password",
}

export interface TextInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
    title?: string;
    type?: TextInputType;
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