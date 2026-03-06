import { ReactNode } from "react";
import { ColorVariant } from "../theme/color_variants";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children?: ReactNode;
    colorVariant?: ColorVariant;
    isIconButton?: boolean;
}

export const VARIANT_COLORS: Record<ColorVariant, { default: string; hover: string}> = {
  [ColorVariant.DEFAULT]: { default: "bg-primary", hover: "hover:bg-primary-light" },
  [ColorVariant.WARNING]: { default: "bg-warning", hover: "hover:bg-warning-light" },
  [ColorVariant.ERROR]: { default: "bg-error", hover: "hover:bg-error-light" },
  [ColorVariant.SUCCESS]: { default: "bg-success", hover: "hover:bg-success-light" },
};