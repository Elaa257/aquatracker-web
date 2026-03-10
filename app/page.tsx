"use client"

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {CardWithHeading} from "@/components/CardWithHeading";
import Image from "next/image";
import Button from "@/components/basic/button";
import {ColorVariant} from "@/types/theme/color_variants";
import { useEffect } from "react";
import { getCurrentUser } from "@/lib/actions";
import { useAuth } from "@/hooks/useAuth";

export default function Home() {
    const { user } = useAuth();

    useEffect(() => {
        console.log("Current user from AuthContext:", user);
    }, [user]);

    return (
        <div className="relative min-h-screen flex flex-col">

            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/background.jpg')" }}
            />

            <div className="absolute inset-0 bg-black/30" />

            <div className="relative z-10 flex flex-col min-h-screen">

                <Header/>

                <main className="flex-1 flex flex-col items-center justify-center gap-3 my-10">

                    <h1 className="flex text-4xl font-semibold mb-8 text-white w-4/5 justify-center items-center">Willkommen bei AquaTracker!</h1>

                    <div className="flex items-center justify-center w-4/5 mb-8 gap-4">

                        <div className="mt-4 px-4 py-3 bg-gray-200 rounded-2xl">
                            Hallo! Ich bin <strong>Finito</strong>!<br/>
                            Ich begleite dich durchs Schwimmtraining, zeige deine Fortschritte<br/>
                            und sorge dafür, dass du motiviert bleibst.<br/>
                            Lass uns zusammen schwimmen und Spaß haben!
                        </div>

                        <div className="flex justify-center items-center">
                            <div className="flex items-center justify-center w-50 h-50 rounded-full bg-white shadow-inner overflow-hidden">
                                <Image
                                    src={"/mascot-happy.svg"}
                                    alt="Maskottchen"
                                    width={160}
                                    height={160}
                                />
                            </div>
                        </div>

                    </div>

                    <Button
                        onClick={() => console.log("clicked Call-to-Action")}
                        className="mb-5 px-8 py-3 text-xl"
                        colorVariant={ColorVariant.DEFAULT}
                    >
                        Jetzt loslegen
                    </Button>

                    <div className="flex flex-wrap justify-center gap-10 mt-10">
                        <CardWithHeading heading="Für Trainer">
                            <ul className="list-disc list-outside space-y-1">
                                <li className="text-primary">
                                    <span className="text-black">Verwalte Trainingsgruppen</span>
                                </li>
                                <li className="text-primary">
                                    <span className="text-black">Erfasse Schwimmzeiten und Fortschritte</span>
                                </li>
                                <li className="text-primary">
                                    <span className="text-black">Setze individuelle Ziele für jedes Kind</span>
                                </li>
                            </ul>
                        </CardWithHeading>

                        <CardWithHeading heading="Für Eltern">
                            <ul className="list-disc list-outside space-y-1">
                                <li className="text-primary">
                                    <span className="text-black">Erhalte wichtige Information zum Training</span>
                                </li>
                                <li className="text-primary">
                                    <span className="text-black">Behalte Termine im Blick</span>
                                </li>
                                <li className="text-primary">
                                    <span className="text-black">Verfolge Fortschritte deines Kindes</span>
                                </li>
                            </ul>
                        </CardWithHeading>

                        <CardWithHeading heading="Für junge Athleten">
                            <ul className="list-disc list-outside space-y-1">
                                <li className="text-primary">
                                    <span className="text-black">Schau dir deine Trainings- und Wettkampfergebnisse an</span>
                                </li>
                                <li className="text-primary">
                                    <span className="text-black">Bekomme Feedback von deinem Trainer</span>
                                </li>
                                <li className="text-primary">
                                    <span className="text-black">Verfolge deine Ziele</span>
                                </li>
                            </ul>
                        </CardWithHeading>
                    </div>
                </main>

                <Footer/>
            </div>
        </div>
    );
}
