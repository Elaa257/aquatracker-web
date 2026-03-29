"use client";
import { useAuth } from "@/hooks/useAuth";
import { useSearchParams } from "next/navigation";

import { SubmitEvent, useState } from "react";
import TextInput from "./basic/text_input";
import { ColorVariant } from "@/types/theme/color_variants";
import { TextInputType } from "@/types/basic_components/text_input";
import Button from "./basic/button";
import { Card } from "@/components/Card";
import Checkbox from "@/components/basic/checkbox";

export default function RegisterForm({ role }: { role: string }) {
  const { signUp, error } = useAuth();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [hasAccepted, setHasAccepted] = useState(false);
  const searchParams = useSearchParams();
  const callback = searchParams.get("callback") || "/profile";

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setFormError("Passwörter stimmen nicht überein.");
      return;
    }

    if (!hasAccepted) {
      setFormError("Bitte akzeptiere die Datenschutzerklärung.");
      return;
    }

    setFormError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      login_name: formData.get("loginName") as string,
      display_name: formData.get("displayName") as string,
      password: formData.get("password") as string,
    };

    await signUp(
      {
        ...data,
        role,
        hasAccepted,
      },
      callback,
    );
    if (error) {
      setFormError("Registrierung konnte nicht abgeschlossen werden.");
    }
  };

  return (
    <Card className="p-10 w-full max-w-md">
      <h1 className="text-3xl font-bold text-center my-2">Registrieren</h1>
      <form onSubmit={handleSubmit} method="POST" className="space-y-7">
        <div>
          <TextInput
            title="Benutzername"
            name="loginName"
            highlightColorVariant={ColorVariant.DEFAULT}
            placeholder="Benutzername"
            required
          />
        </div>
        <div>
          <TextInput
            title="Anzeigename"
            name="displayName"
            placeholder="Anzeigename"
            required
          />
        </div>
        <div>
          <TextInput
            type={TextInputType.PASSWORD}
            title="Passwort"
            name="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div>
          <TextInput
            type={TextInputType.PASSWORD}
            title="Passwort wiederholen"
            name="repeat password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <div className="flex items-start gap-3">
          <Checkbox checked={hasAccepted} onChange={setHasAccepted} />

          <label className="text-sm text-on-surface-alt leading-snug cursor-pointer">
            Ich akzeptiere die{" "}
            <a
              href="/privacy"
              target="_blank"
              className="text-primary underline hover:opacity-80"
            >
              Datenschutzerklärung
            </a>
          </label>
        </div>

        {formError && (
          <p className="text-error text-sm text-center">{formError}</p>
        )}

        <Button
          type="submit"
          colorVariant={ColorVariant.DEFAULT}
          className="w-full"
        >
          Registrieren
        </Button>
      </form>
      <div className="mt-6 text-center text-on-surface-alt text-sm">
        <span>
          Du hast schon ein Konto?{" "}
          <a
            href={`/login?callback=${encodeURIComponent(callback)}`}
            className="text-primary hover:underline"
          >
            Anmelden
          </a>
        </span>
      </div>
    </Card>
  );
}
