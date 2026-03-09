import { ReactNode } from "react";
import { ColorVariant } from "../theme/color_variants";

export interface TableColumn {
    title: string;
    screenReaderOnly?: boolean;
}

export interface TableProps {
    columns: TableColumn[];
    data?: ReactNode[][];
    title?: string;
    resultsPerPage?: number;
    bottomTrailing?: ReactNode;
    colorVariant?: ColorVariant;
}