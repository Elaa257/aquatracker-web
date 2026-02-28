'use client'

import { ModalProps, ModalVariant, VARIANT_COLORS } from '@/types/basic_components/modal'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'

export default function Modal(props: ModalProps) {
    const color = VARIANT_COLORS[props.variant ?? ModalVariant.DEFAULT];

    return (
        <div>
            <Dialog open={props.open} onClose={props.setOpen} className="relative z-10">
                <DialogBackdrop
                    transition
                    className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
                />

                <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                        <DialogPanel
                            transition
                            className="relative transform overflow-hidden rounded-lg bg-surface text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
                        >
                            <div className="bg-surface px-4 pt-5 pb-4 sm:p-6 sm:pb-4 text-on-surface">
                                <div
                                    className={`sm:flex ${props.children ? "sm:items-start" : "sm:items-center"
                                        }`}
                                >
                                    {props.icon && (
                                        <div
                                            className={`mx-auto flex size-12 shrink-0 items-center justify-center rounded-full sm:mx-0 sm:size-10 ${color.iconBg}`}
                                        >
                                            <props.icon className={`size-6 ${color.icon}`} aria-hidden="true" />
                                        </div>
                                    )}
                                    <div className={`text-center sm:text-left ${props.icon && "sm:mt-0 sm:ml-4 mt-3"}`}>
                                        <DialogTitle as="h3" className="text-base font-semibold text-on-surface">
                                            {props.title}
                                        </DialogTitle>
                                        {props.children &&
                                            <div className="mt-2">
                                                {props.children}
                                            </div>
                                        }
                                    </div>
                                </div>
                            </div>
                            <div className="bg-surface-alt px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                                {props.customButtons ?
                                    (
                                        props.customButtons.map((btn, i) => (
                                            <button
                                                key={i}
                                                type="button"
                                                onClick={
                                                    () => {
                                                        props.setOpen(false);
                                                        btn.onClick();
                                                    }
                                                }
                                                className={`inline-flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold sm:ml-3 sm:w-auto ${btn.hasVariantColor ? `${color.button} text-on-color-variant` : "inset-ring-white/5 bg-card hover:bg-card-light text-on-surface"}`}
                                            >
                                                {btn.label}
                                            </button>))
                                    )
                                    :
                                    <>
                                        <button
                                            type="button"
                                            onClick={
                                                () => {
                                                    props.setOpen(false);
                                                    props.onSubmit?.();
                                                }
                                            }
                                            className={`inline-flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold text-on-color-variant sm:ml-3 sm:w-auto ${color.button}`}
                                        >
                                            {props.submitText ?? "Bestätigen"}
                                        </button>
                                        <button
                                            type="button"
                                            data-autofocus
                                            onClick={
                                                () => {
                                                    props.setOpen(false);
                                                    props.onCancel?.();
                                                }
                                            }
                                            className="mt-3 inline-flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold text-on-surface inset-ring inset-ring-white/5 bg-card hover:bg-card-alt sm:mt-0 sm:w-auto"
                                        >
                                            {props.cancelText ?? "Abbrechen"}
                                        </button>
                                    </>}
                            </div>
                        </DialogPanel>
                    </div>
                </div >
            </Dialog >
        </div >
    )
}