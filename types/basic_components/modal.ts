import { ElementType, ReactNode } from "react";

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
    variant?: ModalVariant;
    onCancel?: () => void;
    onSubmit?: () => void;
    cancelText?: string;
    submitText?: string;
    customButtons?: ModalButton[];
}

export enum ModalVariant {
  DEFAULT = "default",
  WARNING = "warning",
  ERROR = "error",
  SUCCESS = "success",
}

export const VARIANT_COLORS: Record<ModalVariant, { iconBg: string; icon: string; button: string }> = {
  [ModalVariant.DEFAULT]: { iconBg: "bg-primary/10", icon: "text-primary", button: "bg-primary hover:bg-primary-light" },
  [ModalVariant.WARNING]: { iconBg: "bg-warning/10", icon: "text-warning", button: "bg-warning hover:bg-warning-light" },
  [ModalVariant.ERROR]: { iconBg: "bg-error/10", icon: "text-error", button: "bg-error hover:bg-error-light" },
  [ModalVariant.SUCCESS]: { iconBg: "bg-success/10", icon: "text-success", button: "bg-success hover:bg-success-light" },
};