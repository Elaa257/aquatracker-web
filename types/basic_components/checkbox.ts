import { ColorVariant } from "../theme/color_variants";

export interface CheckboxProps {
  checked: boolean;
  disabled?: boolean;
  showOnly?: boolean;
  onChange?: (v: boolean) => void;
  colorVariant?: ColorVariant;
}
