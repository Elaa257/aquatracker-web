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