"use client";

import Link from "next/link";
import Image from "next/image";
import { useModal } from "@/components/layout/ModalContext";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/16/solid";
import { useState } from "react";
import { NavButtons } from "@/components/NavButtons";
import Button from "@/components/basic/button";
import { ColorVariant } from "@/types/theme/color_variants";
import { UserIcon } from "@heroicons/react/16/solid";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  const { isSignedIn, logout, user } = useAuth();

  useModal();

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
