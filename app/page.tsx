"use client";

import { CardWithHeading } from "@/components/CardWithHeading";
import Image from "next/image";
import Button from "@/components/basic/button";
import { ColorVariant } from "@/types/theme/color_variants";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const { user } = useAuth();

  useEffect(() => {
    console.log("Current user from AuthContext:", user);
  }, [user]);

  return (
    <div className="relative min-h-screen">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/background.jpg')" }}
      />

      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 flex flex-col mx-2 md:mx-0">
        <div className="flex flex-col items-center justify-start gap-3 mt-16 mb-10">
          <h1 className="flex text-4xl font-semibold mb-8 text-on-color-variant w-4/5 justify-center items-center text-center md:text-left">
            Willkommen bei AquaTracker!
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center w-11/12 md:w-4/5 mb-8 gap-6 md:gap-8">
            <div className="mt-4 px-5 py-4 bg-card rounded-2xl max-w-mdg order-2 md:order-1 text-center md:text-left">
              Hallo! Ich bin <strong>Finito</strong>!<br />
              Ich begleite dich durchs Schwimmtraining, zeige deine Fortschritte
              <span className="hidden md:block" />
              und sorge dafür, dass du motiviert bleibst.
              <span className="hidden md:block" />
              Lass uns zusammen schwimmen und Spaß haben!
            </div>

            <div className="flex justify-center items-center order-1 md:order-2">
              <Image
                src={"/mascot-happy.svg"}
                alt="Maskottchen"
                width={180}
                height={180}
                className="w-32 md:w-40 lg:w-44 h-auto"
              />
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
            <CardWithHeading heading="Für Trainer und Trainerinnen">
              <ul className="list-disc list-outside space-y-1">
                <li className="text-primary">
                  <span className="text-on-surface">
                    Verwalte Trainingsgruppen
                  </span>
                </li>
                <li className="text-primary">
                  <span className="text-on-surface">
                    Erfasse Schwimmzeiten und Fortschritte
                  </span>
                </li>
                <li className="text-primary">
                  <span className="text-on-surface">
                    Setze individuelle Ziele für jedes Kind
                  </span>
                </li>
              </ul>
            </CardWithHeading>

            <CardWithHeading heading="Für Eltern">
              <ul className="list-disc list-outside space-y-1">
                <li className="text-primary">
                  <span className="text-on-surface">
                    Erhalte wichtige Information zum Training
                  </span>
                </li>
                <li className="text-primary">
                  <span className="text-on-surface">
                    Behalte Termine im Blick
                  </span>
                </li>
                <li className="text-primary">
                  <span className="text-on-surface">
                    Verfolge Fortschritte deines Kindes
                  </span>
                </li>
              </ul>
            </CardWithHeading>

            <CardWithHeading heading="Für junge Sportler und Sportlerinnen">
              <ul className="list-disc list-outside space-y-1">
                <li className="text-primary">
                  <span className="text-on-surface">
                    Schau dir deine Trainings- und Wettkampfergebnisse an
                  </span>
                </li>
                <li className="text-primary">
                  <span className="text-on-surface">
                    Bekomme Feedback von deinem Trainer oder deiner Trainerin
                  </span>
                </li>
                <li className="text-primary">
                  <span className="text-on-surface">Verfolge deine Ziele</span>
                </li>
              </ul>
            </CardWithHeading>
          </div>
        </div>
      </div>
    </div>
  );
}
