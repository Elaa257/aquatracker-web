import { ColorVariant } from "@/types/theme/color_variants";
import { Menu, MenuButton, MenuItems, MenuItem, Dialog, DialogBackdrop, DialogPanel, DialogTitle, Button } from "@headlessui/react";
import { ShareIcon, XMarkIcon, ChevronDownIcon, UserGroupIcon } from "@heroicons/react/16/solid";
import { useEffect, useState } from "react";
import { InviteLinkModal } from "./InviteLinkModal";
import ClubModal from "./ClubModal";
import { TrainerProfile } from "@/types/dto/UserProfile";
import { useClub } from "@/hooks/useClub";
import { UsersIcon } from "@heroicons/react/20/solid";
import GroupModal from "./GroupModal";
import { useGroup } from "@/hooks/useGroup";



type Props = {
    profile: TrainerProfile
}

export function TrainerGroupButton(props: Props) {

    const [isLoading, setIsLoading] = useState(false);
    const { data } = useGroup()
    const [mode, setMode] = useState<"create" | "edit">("create");
    const [isGroupModal, setGroupModal] = useState(false);


    return (
        <>
            {/* Share icon with role dropdown */}
            <Menu as="div" className="relative">
                <MenuButton
                    disabled={isLoading}
                    className="cursor-pointer p-2 rounded text-on-color-variant hover:bg-white/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    title="Gruppe"
                >
                    <div className="flex flex-row gap-2 items-center">
                        <UsersIcon className="h-6 w-6" />
                        <span className="font-medium text-base">Gruppe</span>
                    </div>
                </MenuButton>

                <MenuItems
                    transition
                    className="absolute right-0 z-20 mt-1 w-40 origin-top-right rounded-md bg-surface shadow-lg outline-1 outline-black/5 transition data-closed:scale-95 data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in dark:outline-white/10"
                >
                    <div className="py-1">
                        <MenuItem>
                            <span
                                onClick={() => {
                                    setMode("create")
                                    setGroupModal(true);
                                }}
                                className="cursor-pointer block px-4 py-2 text-sm text-gray-700 data-focus:bg-card data-focus:text-gray-900 dark:text-gray-300 dark:data-focus:text-white"
                            >
                                Erstellen
                            </span>
                        </MenuItem>
                        <MenuItem>
                            <span
                                onClick={() => {
                                    setMode("edit");
                                    setGroupModal(true)
                                }}
                                className="cursor-pointer block px-4 py-2 text-sm text-gray-700 data-focus:bg-card data-focus:text-gray-900 dark:text-gray-300 dark:data-focus:text-white"
                            >
                                Bearbeiten
                            </span>
                        </MenuItem>
                    </div>
                </MenuItems>
            </Menu>
            <GroupModal
                open={isGroupModal}
                setOpen={setGroupModal}
                mode={mode}
                groupData={data}
            />
        </>
    );
}