export enum ColorVariant {
  DEFAULT = "default",
  WARNING = "warning",
  ERROR = "error",
  SUCCESS = "success",
}

export const VARIANT_COLORS: Record<
  ColorVariant,
  {
    bg: string;
    iconBg: string;
    hoverBgLight: string;
    checkedBg: string;
    hasCheckedBg: string;
    outline: string;
    text: string;
    border: string;
    checkedBorder: string;
    focusVisibleOutline: string;
  }
> = {
  [ColorVariant.DEFAULT]: {
    bg: "bg-primary",
    iconBg: "bg-primary/10",
    hoverBgLight: "hover:bg-primary-light",
    checkedBg: "checked:bg-primary",
    hasCheckedBg: "has-checked:bg-primary",
    outline: "outline-primary",
    text: "text-primary",
    border: "border-primary",
    checkedBorder: "checked:border-primary",
    focusVisibleOutline: "focus-visible:outline-primary",
  },
  [ColorVariant.WARNING]: {
    bg: "bg-warning",
    iconBg: "bg-warning/10",
    hoverBgLight: "hover:bg-warning-light",
    checkedBg: "checked:bg-warning",
    hasCheckedBg: "has-checked:bg-warning",
    outline: "outline-warning",
    text: "text-warning",
    border: "border-warning",
    checkedBorder: "checked:border-warning",
    focusVisibleOutline: "focus-visible:outline-warning",
  },
  [ColorVariant.ERROR]: {
    bg: "bg-error",
    iconBg: "bg-error/10",
    hoverBgLight: "hover:bg-error-light",
    checkedBg: "checked:bg-error",
    hasCheckedBg: "has-checked:bg-error",
    outline: "outline-error",
    text: "text-error",
    border: "border-error",
    checkedBorder: "checked:border-error",
    focusVisibleOutline: "focus-visible:outline-error",
  },
  [ColorVariant.SUCCESS]: {
    bg: "bg-success",
    iconBg: "bg-success/10",
    hoverBgLight: "hover:bg-success-light",
    checkedBg: "checked:bg-success",
    hasCheckedBg: "has-checked:bg-success",
    outline: "outline-success",
    text: "text-success",
    border: "border-success",
    checkedBorder: "checked:border-success",
    focusVisibleOutline: "focus-visible:outline-success",
  },
};
