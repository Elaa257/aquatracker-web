"use client";

import Link from "next/link";
import { MoonIcon } from "@heroicons/react/16/solid";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const { user, logout } = useAuth();
  const [isSignedIn] = useState(!!user);

  return (
    <header className="w-full px-6 py-5 bg-primary text-white flex items-center justify-center">
        {/*<h1 className="text-2xl font-semibold">Aqua Tracker</h1>*/}

        <div className="flex justify-center items-center">
            <Image
                src={"/AquaTracker-Lettering.svg"}
                alt="Maskottchen"
                width={80}
                height={80}
            />
        </div>

      <div className="flex items-center gap-2 ml-auto">
        <button
          onClick={() => console.log("clicked darkmode/lightmode")}
          className="p-2 rounded hover:bg-gray-200 mx-3"
          title="Light mode / dark mode"
        >
          <MoonIcon className="h-6 w-6" />
        </button>

        {isSignedIn ? (
          <button
            onClick={logout}
            className="bg-secondary text-white rounded hover:underline transition"
          >
            Abmelden
          </button>
        ) : (
          <Link
            href="/login"
            className="bg-secondary text-white rounded hover:underline transition"
          >
            Anmelden
          </Link>
        )}
      </div>
    </header>
  );
}
