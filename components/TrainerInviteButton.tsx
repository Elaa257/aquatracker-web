"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { ShareIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { useState } from "react";
import { createInviteAction, getTrainerGroups } from "@/lib/invite-actions";
import { InviteLinkModal } from "@/components/InviteLinkModal";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import Button from "@/components/basic/button";
import { ColorVariant } from "@/types/theme/color_variants";
import { createInvitation } from "@/lib/clientApi";
import { useProfile } from "@/hooks/useProfile";

export const TrainerInviteButton = () => {
  // Group selection step (Eltern flow)
  const [groupStepOpen, setGroupStepOpen] = useState(false);
  const [groups, setGroups] = useState<TrainingGroup[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<TrainingGroup | null>(
    null,
  );
  const [groupDropdownOpen, setGroupDropdownOpen] = useState(false);
  const { profile } = useProfile();
  // Invite link result
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [inviteUrl, setInviteUrl] = useState("");
  const [inviteRole, setInviteRole] = useState<"parent" | "trainer">("parent");

  const [isLoading, setIsLoading] = useState(false);

  const openParentFlow = async () => {
    setIsLoading(true);
    try {
      const trainerGroups = await getTrainerGroups();
      setGroups(trainerGroups);
      setSelectedGroup(trainerGroups[0] ?? null);
      setGroupStepOpen(true);
    } catch (e) {
      console.error("Fehler beim Laden der Gruppen:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleParentInvite = async () => {
    if (!selectedGroup) return;
    if (!profile?.club) return;
    setIsLoading(true);
    try {
      const { inviteToken } = await createInvitation(profile?.club?.club_id);
      const base = process.env.NEXT_PUBLIC_APP_URL ?? "";
      setInviteUrl(
        `${base}/join?invite=${inviteToken}&group=${selectedGroup.group_id}`,
      );
      setInviteRole("parent");
      setGroupStepOpen(false);
      setInviteModalOpen(true);
    } catch (e) {
      console.error("Fehler beim Erstellen des Einladungslinks:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTrainerInvite = async () => {
    setIsLoading(true);
    if (!profile?.club) return;
    try {
      const { inviteToken } = await createInvitation(profile?.club?.club_id);
      const base = process.env.NEXT_PUBLIC_APP_URL ?? "";
      setInviteUrl(`${base}/join?invite=${inviteToken}`);
      setInviteRole("trainer");
      setInviteModalOpen(true);
    } catch (e) {
      console.error("Fehler beim Erstellen des Einladungslinks:", e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Share icon with role dropdown */}
      <Menu as="div" className="relative">
        <MenuButton
          disabled={isLoading}
          className="cursor-pointer p-2 rounded text-on-color-variant hover:bg-white/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          title="Einladen"
        >
          <div className="flex flex-row gap-2 items-center">
            <ShareIcon className="h-6 w-6" />
            <span className="font-medium text-base">Einladen</span>
          </div>
        </MenuButton>

        <MenuItems
          transition
          className="absolute right-0 z-20 mt-1 w-40 origin-top-right rounded-md bg-surface shadow-lg outline-1 outline-black/5 transition data-closed:scale-95 data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in dark:outline-white/10"
        >
          <div className="py-1">
            <MenuItem>
              <span
                onClick={openParentFlow}
                className="cursor-pointer block px-4 py-2 text-sm text-gray-700 data-focus:bg-card data-focus:text-gray-900 dark:text-gray-300 dark:data-focus:text-white"
              >
                Eltern
              </span>
            </MenuItem>
            <MenuItem>
              <span
                onClick={handleTrainerInvite}
                className="cursor-pointer block px-4 py-2 text-sm text-gray-700 data-focus:bg-card data-focus:text-gray-900 dark:text-gray-300 dark:data-focus:text-white"
              >
                Trainer
              </span>
            </MenuItem>
          </div>
        </MenuItems>
      </Menu>

      {/* Group selection step for parents */}
      <Dialog
        open={groupStepOpen}
        onClose={() => setGroupStepOpen(false)}
        className="relative z-10"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
        />
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="relative w-full max-w-sm rounded-xl bg-surface text-on-surface shadow-xl outline outline-1 outline-white/10 transition-all data-closed:scale-95 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
            >
              <div className="flex items-center justify-between px-5 pt-5 pb-3">
                <DialogTitle className="text-base font-semibold">
                  Kind einladen
                </DialogTitle>
                <button
                  onClick={() => setGroupStepOpen(false)}
                  className="rounded-md p-1 text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="size-5" />
                </button>
              </div>

              <div className="px-5 pb-2">
                <p className="text-sm text-gray-500">
                  Wähle die Gruppe, der das Kind zugeordnet wird.
                </p>
              </div>

              <div className="px-5 pb-5 pt-2">
                <label className="block text-sm font-medium text-on-surface mb-2">
                  Gruppe
                </label>

                {/* Group dropdown */}
                <Menu as="div" className="relative w-full">
                  <MenuButton
                    onClick={() => setGroupDropdownOpen(!groupDropdownOpen)}
                    className="cursor-pointer inline-flex w-full justify-between items-center gap-x-1.5 rounded-md bg-card px-3 py-2 text-sm font-semibold shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-card-alt dark:inset-ring-white/5"
                  >
                    {selectedGroup?.name ?? "-- Gruppe auswählen --"}
                    <ChevronDownIcon className="size-5 text-gray-400" />
                  </MenuButton>
                  <MenuItems className="absolute left-0 z-30 mt-1 w-full origin-top-left rounded-md bg-surface shadow-lg outline-1 outline-black/5 dark:outline-white/10">
                    <div className="py-1">
                      {groups.length === 0 ? (
                        <span className="block px-4 py-2 text-sm text-gray-400">
                          Keine Gruppen vorhanden
                        </span>
                      ) : (
                        groups.map((group) => (
                          <MenuItem key={group.group_id}>
                            <span
                              onClick={() => setSelectedGroup(group)}
                              className="cursor-pointer block px-4 py-2 text-sm text-gray-700 data-focus:bg-card data-focus:text-gray-900 dark:text-gray-300 dark:data-focus:text-white"
                            >
                              {group.name}
                            </span>
                          </MenuItem>
                        ))
                      )}
                    </div>
                  </MenuItems>
                </Menu>
              </div>

              <div className="border-t border-white/10 bg-surface-alt px-5 py-3 flex justify-end gap-2 rounded-b-xl">
                <Button onClick={() => setGroupStepOpen(false)}>
                  Abbrechen
                </Button>
                <Button
                  onClick={handleParentInvite}
                  disabled={!selectedGroup || isLoading}
                  colorVariant={ColorVariant.DEFAULT}
                >
                  {isLoading ? "Lädt..." : "Link erstellen"}
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>

      {/* Invite link result modal */}
      <InviteLinkModal
        open={inviteModalOpen}
        onClose={() => setInviteModalOpen(false)}
        inviteUrl={inviteUrl}
        role={inviteRole}
      />
    </>
  );
};
