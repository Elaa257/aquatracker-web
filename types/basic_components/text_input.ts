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