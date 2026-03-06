import { ColorVariant } from "../theme/color_variants";

export interface PaginationProps {
    min?: number;
    current: number;
    max: number;
    onChange: (p: number) => void;
    colorVariant?: ColorVariant;
}

export interface PaginationElementProps {
    value: number;
    currentPage: number;
    colorVariant?: ColorVariant;
    onClick: (p: number) => void;
}

export const VARIANT_COLORS: Record<ColorVariant, { selectedBg: string }> = {
  [ColorVariant.DEFAULT]: { selectedBg: "bg-primary" },
  [ColorVariant.WARNING]: { selectedBg: "bg-warning" },
  [ColorVariant.ERROR]: { selectedBg: "bg-error" },
  [ColorVariant.SUCCESS]: { selectedBg: "bg-success" },
};