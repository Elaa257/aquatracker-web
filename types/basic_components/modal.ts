import { ElementType, ReactNode } from "react";
import { ColorVariant } from "../theme/color_variants";

export interface ModalButton {
  label: string;
  hasVariantColor: boolean;
  onClick: () => void;
}

export interface ModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  title: string;
  children?: ReactNode;
  icon?: ElementType;
  colorVariant?: ColorVariant;
  onCancel?: () => void;
  onSubmit?: () => void;
  autoCloseOnSubmit?: boolean;
  cancelText?: string;
  submitText?: string;
  customButtons?: ModalButton[];
}
