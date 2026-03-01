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
    cancelText?: string;
    submitText?: string;
    customButtons?: ModalButton[];
}

export const VARIANT_COLORS: Record<ColorVariant, { iconBg: string; icon: string; button: string }> = {
  [ColorVariant.DEFAULT]: { iconBg: "bg-primary/10", icon: "text-primary", button: "bg-primary hover:bg-primary-light" },
  [ColorVariant.WARNING]: { iconBg: "bg-warning/10", icon: "text-warning", button: "bg-warning hover:bg-warning-light" },
  [ColorVariant.ERROR]: { iconBg: "bg-error/10", icon: "text-error", button: "bg-error hover:bg-error-light" },
  [ColorVariant.SUCCESS]: { iconBg: "bg-success/10", icon: "text-success", button: "bg-success hover:bg-success-light" },
};