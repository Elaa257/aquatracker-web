"use client";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { SubmitEvent, useEffect } from "react";
import TextInput from "./basic/text_input";
import { TextInputType } from "@/types/basic_components/text_input";

export default function LoginForm() {
  const { login, isSignedIn, error } = useAuth();
  const router = useRouter();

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
            data-cy="login-name"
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
            data-cy="login-password"
            className="w-full"
            placeholder="Passwort"
            required
          />
        </div>
        {error && (
          <p data-cy="login-error" className="text-error text-sm text-center">
            {error}
          </p>
        )}
        <button
          data-cy="login-submit"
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
