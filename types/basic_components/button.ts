import { ReactNode } from "react";
import { ColorVariant } from "../theme/color_variants";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children?: ReactNode;
    colorVariant?: ColorVariant;
    isIconButton?: boolean;
}