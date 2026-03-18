export interface MultiSelectProps {
  title?: string; // only gets displayed if searchable is false
  values: string[];
  onSelect: (selectedIndices: number[]) => void;
  searchable?: boolean;
  openToRight?: boolean;
  selected?: number[];
}
