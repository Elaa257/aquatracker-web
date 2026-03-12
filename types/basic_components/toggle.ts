import { CheckboxProps } from "./checkbox";

export interface ToggleProps extends Omit<CheckboxProps, "checked"> {
  toggled: boolean;
  title?: string;
}
