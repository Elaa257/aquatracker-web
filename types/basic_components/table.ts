import { ReactNode } from "react";
import { ColorVariant } from "../theme/color_variants";

export type SortDirection = "asc" | "desc";

export interface TableColumn {
  title: string;
  screenReaderOnly?: boolean;
  sortable?: boolean;
  defaultSort?: SortDirection;
}

export interface TableProps {
  columns: TableColumn[];
  data?: ReactNode[][];
  title?: string;
  resultsPerPage?: number;
  bottomTrailing?: ReactNode;
  colorVariant?: ColorVariant;
}
