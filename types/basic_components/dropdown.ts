import { ReactElement } from "react";

export interface DropdownProps {
  title: ReactElement | string;
  values: (ReactElement | string)[];
  openToRight?: boolean;
  onSelect: (i: number) => void;
}
