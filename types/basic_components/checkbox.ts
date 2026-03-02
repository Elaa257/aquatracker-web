import { ColorVariant } from "../theme/color_variants";

export interface CheckboxProps {
    checked: boolean;
    disabled?: boolean;
    onChange: (v: boolean) => void;
    colorVariant?: ColorVariant;
}

export const VARIANT_COLORS: Record<ColorVariant, { checkedBg: string, checkedBorder: string, focusVisible: string }> = {
  [ColorVariant.DEFAULT]: { checkedBg: "checked:bg-primary", checkedBorder: "checked:border-primary", focusVisible: "focus-visible:outline-primary" },
  [ColorVariant.WARNING]: { checkedBg: "checked:bg-warning", checkedBorder: "checked:border-warning", focusVisible: "focus-visible:outline-warning"},
  [ColorVariant.ERROR]: { checkedBg: "checked:bg-error", checkedBorder: "checked:border-error", focusVisible: "focus-visible:outline-error" },
  [ColorVariant.SUCCESS]: { checkedBg: "checked:bg-success", checkedBorder: "checked:border-success", focusVisible: "focus-visible:outline-success" },
};