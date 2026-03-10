import { ElementType } from "react";
import { ColorVariant } from "../theme/color_variants";

export interface Tab {
    name: string;
    icon?: ElementType;
}

export interface TabBarProps {
  tabs: Tab[];
  selectedTab: number;
  onSelect: (v: number) => void;
  colorVariant?: ColorVariant;
}
