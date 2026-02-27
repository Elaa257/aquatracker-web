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
  [ModalVariant.DEFAULT]: { iconBg: "bg-blue-500/10", icon: "text-blue-500", button: "bg-blue-500 hover:bg-blue-400" },
  [ModalVariant.WARNING]: { iconBg: "bg-yellow-500/10", icon: "text-yellow-500", button: "bg-yellow-600 hover:bg-yellow-500" },
  [ModalVariant.ERROR]: { iconBg: "bg-red-500/10", icon: "text-red-500", button: "bg-red-600 hover:bg-red-500" },
  [ModalVariant.SUCCESS]: { iconBg: "bg-green-500/10", icon: "text-green-500", button: "bg-green-600 hover:bg-green-500" },
};