"use client"

import Link from "next/link";
import {MoonIcon} from "@heroicons/react/16/solid";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";

export default function Header() {
    const {user, logout} = useAuth();
    const [isSignedIn, setIsSignedIn] = useState(!!user);

    useEffect(() => {
        setIsSignedIn(!!user);
    }, [user]);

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

                {isSignedIn ? <button
                    onClick={logout}
                    className="bg-secondary text-white rounded hover:underline transition"
                >
                    Abmelden
                </button> : <Link
                    href="/login"
                    className="bg-secondary text-white rounded hover:underline transition"
                >
                    Anmelden                       
                </Link>}
            </div>
        </header>
    );
}