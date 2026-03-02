import { CheckboxProps, VARIANT_COLORS } from "@/types/basic_components/checkbox";
import { ColorVariant } from "@/types/theme/color_variants";

export default function Checkbox(props: CheckboxProps) {
    const checked = props.checked ?? false;
    const disabled = props.disabled ?? false;
    const color = VARIANT_COLORS[props.colorVariant ?? ColorVariant.DEFAULT];
    

    return (
        <div className="group grid size-4 grid-cols-1">
            <input
                id="offers"
                name="offers"
                type="checkbox"
                checked={checked}
                disabled={disabled}
                onChange={() => props.onChange?.(!checked)}
                aria-describedby="offers-description"
                className={`${color.checkedBg} ${color.checkedBorder} ${color.focusVisible} bg-card col-start-1 row-start-1 appearance-none rounded-sm border border-card-alt focus-visible:outline-2 focus-visible:outline-offset-2 disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-100 dark:border-white/10 dark:disabled:border-white/5 dark:disabled:bg-white/10 dark:disabled:checked:bg-white/10 forced-colors:appearance-auto`}
            />
            <svg
                fill="none"
                viewBox="0 0 14 14"
                className="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-disabled:stroke-gray-950/25 dark:group-has-disabled:stroke-white/25"
            >
                <path
                    d="M3 8L6 11L11 3.5"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-0 group-has-checked:opacity-100"
                />
                <path
                    d="M3 7H11"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-0 group-has-indeterminate:opacity-100"
                />
            </svg>
        </div>
    )
}