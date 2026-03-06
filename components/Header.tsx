"use client"

import Link from "next/link";
import {MoonIcon} from "@heroicons/react/16/solid";

export default function Header() {
    const userId = 2; /*TODO: replace*/

    return (
        <header className="w-full px-6 py-5 bg-primary text-white flex items-center justify-center">
            <h1 className="text-2xl font-semibold">Aqua Tracker</h1>

            <div className="flex items-center gap-2 ml-auto">
                <button
                    onClick={() => console.log("clicked darkmode/lightmode")}
                    className="p-2 rounded hover:bg-gray-200 mx-3"
                    title="Einstellungen"
                >
                    <MoonIcon className="h-6 w-6" />
                </button>

                <Link className="hover:underline" href={`/profile/${userId}`}>Anmelden</Link>
            </div>
        </header>
    );
}