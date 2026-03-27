"use client";

import Link from "next/link";
import Image from "next/image";
import { useModal } from "@/components/layout/ModalContext";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/16/solid";
import { useEffect, useState } from "react";
import { NavButtons } from "@/components/NavButtons";
import Button from "@/components/basic/button";
import { ColorVariant } from "@/types/theme/color_variants";
import { useAuth } from "@/hooks/useAuth";
import { ProfileType } from "@/types/dto/UserProfile";
import { getProfile } from "@/lib/clientApi";

export default function Header() {
  const { setIsEditProfileOpen } = useModal();
  const [menuOpen, setMenuOpen] = useState(false);

  const { isSignedIn } = useAuth();



  return (
    <header className="w-full px-4 md:px-6 py-4 bg-primary text-on-color-variant">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <Image
            src={"/AquaTracker-Lettering.svg"}
            alt="Logo"
            width={80}
            height={80}
            className="w-16 md:w-20 h-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex ml-auto">
          <NavButtons
            setMenuOpen={setMenuOpen}
            setIsEditProfileOpen={setIsEditProfileOpen}
          />
        </div>

        {/* Burger Button */}
        <Button
          isIconButton={true}
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          colorVariant={ColorVariant.DEFAULT}
        >
          {menuOpen ? (
            <XMarkIcon className="h-7 w-7" />
          ) : (
            <Bars3Icon className="h-7 w-7" />
          )}
        </Button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mt-4 md:hidden flex flex-col gap-2">
          <NavButtons
            mobile
            setMenuOpen={setMenuOpen}
            setIsEditProfileOpen={setIsEditProfileOpen}
          />
        </div>
      )}
    </header>
  );
}
