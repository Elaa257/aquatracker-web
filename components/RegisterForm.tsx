"use client";
import { useAuth } from "@/hooks/useAuth";
import { redirect } from "next/navigation";

import { SubmitEvent } from "react";
import TextInput from "./basic/text_input";
import { ColorVariant } from "@/types/theme/color_variants";
import { TextInputType } from "@/types/basic_components/text_input";
import Button from "./basic/button";

export default function RegisterForm({ role }: { role: string }) {
  const { signUp, error } = useAuth();

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      login_name: formData.get("loginName") as string,
      display_name: formData.get("displayName") as string,
      password: formData.get("password") as string,
    };

    await signUp(data.login_name, data.display_name, data.password, role, true);
    if (!error) {
      redirect("/profile");
    } else {
      console.error("Registration error:", error);
    }
  };

  return (
    <div className="flex flex-col min-h-screen justify-center flex-1 ">
      <h1 className="text-3xl font-bold text-center my-6">Registrieren</h1>
      <div className="bg-surface rounded-lg shadow-lg w-full  max-w-xl p-8 mx-auto items-center">
        <form onSubmit={handleSubmit} method="POST" className="space-y-7">
          <div>
            <TextInput
              title="Login Name"
              name="loginName"
              highlightColorVariant={ColorVariant.DEFAULT}
              placeholder="Login Name"
              required
            />
          </div>
          <div>
            <TextInput
              title="Anzeige Name"
              name="displayName"
              placeholder="Display Name"
              required
            />
          </div>
          <div>
            <TextInput
              type={TextInputType.PASSWORD}
              title="Password"
              name="password"
              placeholder="••••••••"
              required
            />
          </div>
          <Button
            type="submit"
            colorVariant={ColorVariant.DEFAULT}
            className="w-full"
          >
            Register
          </Button>
        </form>
        <div className="mt-6 text-center text-surface-alt text-sm">
          <span>
            Du hast schon ein Konto?{" "}
            <a href="/login" className="text-primary hover:underline">
              Login
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
