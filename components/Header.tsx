"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import Image from "next/image";
import { Role } from "@/types/dto/UserProfile";
import { useModal } from "@/components/layout/ModalContext";
import { TrainerInviteButton } from "@/components/TrainerInviteButton";
import Button from "@/components/basic/button";
import { ColorVariant } from "@/types/theme/color_variants";
import {
  ArrowLeftEndOnRectangleIcon,
  ArrowLeftStartOnRectangleIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  UserIcon,
} from "@heroicons/react/16/solid";
import { usePathname, useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();

  const isProfilePage = pathname === "/profile";

  const { isSignedIn, logout, user } = useAuth();

  const { setIsEditProfileOpen } = useModal();

  return (
    <header className="w-full px-6 py-5 bg-primary text-on-color-variant flex items-center justify-center">
      <div className="flex justify-center items-center">
        <Link href="/">
          <Image
            src={"/AquaTracker-Lettering.svg"}
            alt="Maskottchen"
            width={80}
            height={80}
          />
        </Link>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {isSignedIn && (
          <Button
            onClick={() => router.push("/profile")}
            title="Profil"
            colorVariant={ColorVariant.DEFAULT}
          >
            <div className="flex flex-row gap-2 items-center">
              <UserIcon className="h-6 w-6 text-on-color-variant" />
              <span className="font-medium text-base">Profil</span>
            </div>
          </Button>
        )}

        {isSignedIn && user?.role !== Role.child && (
          <Button
            onClick={() => router.push("/")} //TODO: link to board
            title="Schwarzes Brett"
            colorVariant={ColorVariant.DEFAULT}
          >
            <div className="flex flex-row gap-2 items-center">
              <ClipboardDocumentListIcon className="h-6 w-6 text-on-color-variant" />
              <span className="font-medium text-base">Schwarzes Brett</span>
            </div>
          </Button>
        )}

        {isSignedIn && isProfilePage && user?.role !== Role.child && (
          <Button
            onClick={() => setIsEditProfileOpen(true)}
            title="Einstellungen"
            colorVariant={ColorVariant.DEFAULT}
          >
            <div className="flex flex-row gap-2 items-center">
              <Cog6ToothIcon className="h-6 w-6 text-on-color-variant" />
              <span className="font-medium text-base">Einstellungen</span>
            </div>
          </Button>
        )}

        {isSignedIn && isProfilePage && user?.role === Role.trainer && (
          <TrainerInviteButton />
        )}

        {isSignedIn ? (
          <Button
            onClick={logout}
            title="Abmelden"
            colorVariant={ColorVariant.DEFAULT}
          >
            <div className="flex flex-row gap-2 items-center">
              <ArrowLeftStartOnRectangleIcon className="h-6 w-6 text-on-color-variant" />
              <span className="font-medium text-base">Abmelden</span>
            </div>
          </Button>
        ) : (
          <Button
            onClick={() => router.push("/login")}
            title="Abmelden"
            colorVariant={ColorVariant.DEFAULT}
            className="text-base"
          >
            <div className="flex flex-row gap-2 items-center">
              <ArrowLeftEndOnRectangleIcon className="h-6 w-6 text-on-color-variant" />
              <span className="font-medium text-base">Anmelden</span>
            </div>
          </Button>
        )}
      </div>
    </header>
  );
}
