import { ReactElement } from "react";
import { ColorVariant } from "../theme/color_variants";

export interface DropdownProps {
  title: ReactElement | string;
  values: (ReactElement | string)[];
  openToRight?: boolean;
  onSelect: (i: number) => void;
  color?: ColorVariant;
}
