"use client";

import { QRCodeSVG } from "qrcode.react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import {
  XMarkIcon,
  ClipboardDocumentIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import Button from "@/components/basic/button";
import { ColorVariant } from "@/types/theme/color_variants";
import { Role } from "@/types/dto/UserProfile";

interface InviteLinkModalProps {
  open: boolean;
  onClose: () => void;
  inviteUrl: string;
  role: "parent" | "trainer";
}

/*TODO: use our components*/
export const InviteLinkModal = ({
  open,
  onClose,
  inviteUrl,
  role,
}: InviteLinkModalProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onClose={onClose} className="relative z-10">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
      />
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            transition
            className="relative w-full max-w-sm transform rounded-xl bg-surface text-on-surface shadow-xl outline outline-white/10 transition-all data-closed:scale-95 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
          >
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <DialogTitle className="text-base font-semibold">
                Einmaliger Einladungslink
              </DialogTitle>
              <button
                onClick={onClose}
                className="rounded-md p-1 text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="size-5" />
              </button>
            </div>

            <div className="px-5 pb-2">
              <p className="text-sm text-gray-500">
                {role === Role.parent
                  ? "Teile diesen Link mit einem Elternteil. Er ist einmalig und verfällt nach 7 Tagen."
                  : "Teile diesen Link mit einem neuen Trainer. Er ist einmalig und verfällt nach 7 Tagen."}
              </p>
            </div>

            <div className="flex justify-center py-4">
              <QRCodeSVG value={inviteUrl} size={180} />
            </div>

            <div className="px-5 pb-5">
              <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-surface-alt px-3 py-2">
                <span className="flex-1 truncate text-xs text-gray-500 font-mono">
                  {inviteUrl}
                </span>
                <button
                  onClick={handleCopy}
                  className="shrink-0 rounded p-1 text-gray-400 hover:text-gray-700 transition-colors"
                  title="Link kopieren"
                >
                  {copied ? (
                    <CheckIcon className="size-4 text-success" />
                  ) : (
                    <ClipboardDocumentIcon className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="border-t border-white/10 bg-surface-alt px-5 py-3 flex justify-end rounded-b-xl">
              <Button onClick={onClose} colorVariant={ColorVariant.DEFAULT}>
                Schließen
              </Button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};
