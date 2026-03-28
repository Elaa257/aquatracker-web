"use client";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { SubmitEvent, useEffect, useState } from "react";
import TextInput from "./basic/text_input";
import { TextInputType } from "@/types/basic_components/text_input";

export default function LoginForm() {
  const { login, acceptDatenschutz, isSignedIn, requiresAcceptance, error } = useAuth();
  const router = useRouter();
  const [hasChecked, setHasChecked] = useState(false);
  const [acceptError, setAcceptError] = useState<string | null>(null);

  useEffect(() => {
    if (isSignedIn) {
      router.replace("/profile");
    }
  }, [isSignedIn, router]);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      login_name: formData.get("loginName") as string,
      password: formData.get("password") as string,
    };
    await login(data.login_name, data.password);
  };

  const handleAccept = async () => {
    if (!hasChecked) {
      setAcceptError("Bitte akzeptiere die Datenschutzerklärung, um fortzufahren.");
      return;
    }
    setAcceptError(null);
    await acceptDatenschutz();
  };

  if (requiresAcceptance) {
    return (
      <div className="bg-surface rounded-lg shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-primary mb-4">
          Datenschutzerklärung
        </h1>
        <p className="text-on-surface text-sm mb-6">
          Um fortzufahren, musst du unsere Datenschutzerklärung akzeptieren.
        </p>
        <label className="flex items-start gap-3 cursor-pointer mb-4">
          <input
            type="checkbox"
            checked={hasChecked}
            onChange={(e) => {
              setHasChecked(e.target.checked);
              if (e.target.checked) setAcceptError(null);
            }}
            className="mt-1 w-4 h-4 accent-primary flex-shrink-0"
          />
          <span className="text-sm text-on-surface">
            Ich akzeptiere die{" "}
            <a
              href="/privacy"
              target="_blank"
              className="text-primary underline"
            >
              Datenschutzerklärung
            </a>
            .
          </span>
        </label>
        {(acceptError || error) && (
          <p className="text-error text-sm mb-4">{acceptError ?? error}</p>
        )}
        <button
          onClick={handleAccept}
          className="w-full bg-primary text-on-color-variant py-2 rounded font-semibold transition"
        >
          Zustimmen und anmelden
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg shadow-lg p-8 w-full max-w-md">
      <h1 className="text-3xl font-bold text-center text-primary mb-6">
        Anmelden
      </h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <TextInput
            title="Benutzername"
            name="loginName"
            className="w-full"
            placeholder="Dein Benutzername"
            required
          />
        </div>
        <div>
          <TextInput
            title="Passwort"
            type={TextInputType.PASSWORD}
            name="password"
            className="w-full"
            placeholder="Passwort"
            required
          />
        </div>
        {error && <p className="text-error text-sm text-center">{error}</p>}
        <button
          type="submit"
          className="w-full bg-primary text-on-color-variant py-2 rounded font-semibold transition"
        >
          Anmelden
        </button>
      </form>
      <div className="mt-6 text-center text-on-surface-alt text-sm">
        <span>
          Benötigst du Hilfe? Kontaktiere deine Schwimmtrainerin oder deinen
          Schwimmtrainer.
        </span>
      </div>
    </div>
  );
}
