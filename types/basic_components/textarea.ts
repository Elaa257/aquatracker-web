import { TextareaHTMLAttributes } from "react";
import { ColorVariant } from "../theme/color_variants";

export type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  title?: string;
  annotation?: string;
  highlight?: boolean;
  highlightColorVariant?: ColorVariant;
};
