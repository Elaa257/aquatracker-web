import { ColorVariant } from "../theme/color_variants";

export interface DatePickerProps {
    selected?: Date;
    onSelect: (d: Date) => void;
    colorVariant?: ColorVariant;
}