import { ColorVariant } from "../theme/color_variants";

export interface DateInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    title?: string;
    annotation?: string; /* Can be used for error messages for example */
    highlight?: boolean;
    highlightColorVariant?: ColorVariant;
    datePickerColorVariant?: ColorVariant;
}