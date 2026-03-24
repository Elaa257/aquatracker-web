"use client";

import Link from "next/link";
import { MoonIcon } from "@heroicons/react/16/solid";
import { useAuth } from "@/hooks/useAuth";
import Image from "next/image";
import { Role } from "@/types/dto/UserProfile";
import { CogIcon } from "@heroicons/react/20/solid";
import { useModal } from "@/components/layout/ModalContext";
import { TrainerInviteButton } from "@/components/TrainerInviteButton";

export default function Header() {
  const { isSignedIn, logout, user } = useAuth();

  const { setIsEditProfileOpen } = useModal();

  return (
    <header className="w-full px-6 py-5 bg-primary text-on-color-variant flex items-center justify-center">
      <div className="flex justify-center items-center">
        <Image
          src={"/AquaTracker-Lettering.svg"}
          alt="Maskottchen"
          width={80}
          height={80}
        />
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
            className="p-2 rounded"
            title="Einstellungen"
          >
            <CogIcon className="h-6 w-6" />
          </button>
        )}

        {isSignedIn && user?.role && (
          <span className="text-sm capitalize opacity-80">{user.role}</span>
        )}

        {isSignedIn ? (
          <button
            onClick={logout}
            className="rounded hover:underline transition"
          >
            Abmelden
          </button>
        ) : (
          <Link
            href="/login"
            className="bg-secondary rounded hover:underline transition"
          >
            Anmelden
          </Link>
        )}
      </div>
    </header>
  );
}
