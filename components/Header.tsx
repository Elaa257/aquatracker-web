"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import Image from "next/image";
import { Role } from "@/types/dto/UserProfile";
import { useModal } from "@/components/layout/ModalContext";
import { TrainerInviteButton } from "@/components/TrainerInviteButton";
import Button from "@/components/basic/button";
import { ColorVariant } from "@/types/theme/color_variants";
import { Cog6ToothIcon, UserIcon } from "@heroicons/react/16/solid";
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

      <div className="flex items-center gap-3 ml-auto">
        {isSignedIn && (
          <Button
            onClick={() => router.push("/profile")}
            title="Profil"
            colorVariant={ColorVariant.DEFAULT}
            isIconButton={true}
          >
            <UserIcon className="h-6 w-6 text-on-color-variant" />
          </Button>
        )}
      </div>
      <div className="flex items-center gap-4 ml-auto">
        {isSignedIn && user?.role !== Role.child && (
          <Link
            href="/bulletin-board"
            className="text-sm hover:underline transition"
          >
            Schwarzes Brett
          </Link>
        )}
      </div>
        <button
          onClick={() => console.log("clicked darkmode/lightmode")}
          className="p-2 rounded mx-3"
          title="Light mode / dark mode"
        >
          <MoonIcon className="h-6 w-6" />
        </button>

        {isSignedIn && user?.role === Role.trainer && <TrainerInviteButton />}

        {isSignedIn && user?.role !== Role.child && (
          <button
            onClick={() => setIsEditProfileOpen(true)}
            title="Einstellungen"
            colorVariant={ColorVariant.DEFAULT}
            isIconButton={true}
          >
            <Cog6ToothIcon className="h-6 w-6 text-on-color-variant" />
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
            className="text-base"
          >
            Abmelden
          </Button>
        ) : (
          <Button
            onClick={() => router.push("/login")}
            title="Abmelden"
            colorVariant={ColorVariant.DEFAULT}
            className="text-base"
          >
            Anmelden
          </Button>
        )}
      </div>
    </header>
  );
}
