import { CardWithHeading } from "@/components/CardWithHeading";
import { SubPageWrapper } from "@/components/layout/SubPageWrapper";
import Link from "next/link";
import { Suspense } from "react";

export default async function Register({
  searchParams,
}: {
  searchParams: Promise<{ callback?: string; group?: string }>;
}) {
  const { callback, group } = await searchParams;
  let callbackUrl = callback || "/profile";
  if (group && callbackUrl !== "/profile") {
    callbackUrl = `${callbackUrl}&group=${group}`;
  }
  return (
    <SubPageWrapper>
      <Suspense fallback={<div>Lade Registrierungsoptionen...</div>}>
        <div className="flex flex-col items-center justify-center flex-1">
          <h1 className="text-3xl font-bold mb-8 mt-8">Registrieren</h1>
          <div className="flex flex-col md:flex-row gap-8 w-full max-w-2xl py-20 items-center justify-center">
            <Link
              href={`/register/parent?callback=${encodeURIComponent(callbackUrl)}`}
            >
              <button className="w-full md:w-1/2">
                <CardWithHeading
                  heading="Als Elternteil registrieren"
                  className="transition-shadow duration-200 hover:shadow-lg cursor-pointer"
                >
                  <p className="text-gray-700 text-base">
                    Registriere dich als Elternteil, um die Fortschritte deines
                    Kindes zu verfolgen und wichtige Informationen zum Training
                    zu erhalten.
                  </p>
                </CardWithHeading>
              </button>
            </Link>
            <Link
              href={`/register/trainer?callback=${encodeURIComponent(callbackUrl)}`}
            >
              <button className="w-full md:w-1/2">
                <CardWithHeading
                  heading="Als Trainerin oder Trainer registrieren"
                  className="transition-shadow duration-200 hover:shadow-lg cursor-pointer"
                >
                  <p className="text-gray-700 text-base">
                    Registriere dich als Trainerin oder Trainer, um
                    Trainingsgruppen zu verwalten, wichtige Informationen zu
                    teilen und Kinder beim Schwimmen zu unterstützen.
                  </p>
                </CardWithHeading>
              </button>
            </Link>
          </div>
          <div className="mt-6 text-center text-on-surface-alt text-sm">
            <span>
              Du hast schon ein Konto?{" "}
              <Link
                href={`/login?callback=${encodeURIComponent(callbackUrl)}`}
                className="text-primary hover:underline"
              >
                Anmelden
              </Link>
            </span>
          </div>
        </div>
      </Suspense>
    </SubPageWrapper>
  );
}
