import { ColorVariant } from "../theme/color_variants";
import { CheckboxProps } from "./checkbox";

export interface ToggleProps extends Omit<CheckboxProps, "checked"> {
    toggled: boolean;
}

export const VARIANT_COLORS: Record<ColorVariant, { checkedBg: string, outline: string }> = {
  [ColorVariant.DEFAULT]: { checkedBg: "has-checked:bg-primary", outline: "outline-primary" },
  [ColorVariant.WARNING]: { checkedBg: "has-checked:bg-warning", outline: "outline-warning" },
  [ColorVariant.ERROR]: { checkedBg: "has-checked:bg-error", outline: "outline-error" },
  [ColorVariant.SUCCESS]: { checkedBg: "has-checked:bg-success", outline: "outline-success" },
};