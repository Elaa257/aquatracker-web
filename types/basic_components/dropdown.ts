export interface DropdownProps {
    title: string;
    values: string[];
    openToRight?: boolean;
    onSelect: (i: number) => void;
}