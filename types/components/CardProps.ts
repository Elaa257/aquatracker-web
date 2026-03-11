import { ReactNode } from "react";
import { TabWithContent } from "@/types/basic_components/tab_bar";
import { ColorVariant } from "@/types/theme/color_variants";

export interface CardProps {
  children: ReactNode;
  className?: string;
}

export interface CardWithTabsProps {
  tabs: TabWithContent[];
  defaultTab?: number;
  colorVariant?: ColorVariant;
  className?: string;
}
