"use client";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SubmitEvent } from "react";
import TextInput from "./basic/text_input";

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

  /*TODO: use our input*/
  return (
    <div className="bg-surface rounded-lg shadow-lg p-8 w-full max-w-md">
      <h1 className="text-3xl font-bold text-center text-primary mb-6">
        Anmelden
      </h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <TextInput
            title="Login Name"
            name="loginName"
            className="w-full"
            placeholder="Dein Login Name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">
            Password
          </label>
          <input
            type="password"
            name="password"
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-300"
            placeholder="••••••••"
            required
          />
        </div>
        {error && <p className="text-error text-sm text-center">{error}</p>}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition"
        >
          Anmelden
        </button>
      </form>
      <div className="mt-6 text-center text-gray-500 text-sm">
        <span>Benötigen Sie Hilfe? Kontaktieren Sie Ihren Schwimmtrainer.</span>
      </div>
    </div>
  );
}
