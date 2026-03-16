import { ReactElement } from "react";
import { ColorVariant } from "../theme/color_variants";

export interface CheckboxListChangeResult {
  id: number;
  value: boolean;
}

export interface CheckboxListElement {
  title?: string | ReactElement;
  checked: boolean;
  disabled?: boolean;
  showOnly?: boolean;
}

export interface CheckboxListProps {
  title?: string;
  elements: CheckboxListElement[];
  onChange: (r: CheckboxListChangeResult) => void;
  colorVariant?: ColorVariant;
  annotation?: string; /* Can be used for error messages for example */
  highlight?: boolean;
  highlightColorVariant?: ColorVariant;
}
