"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthContext";
import { loginUser } from "@/lib/actions";
import { loginableFakeUsers } from "@/lib/api/testData";

export default function FakeApiLoginButtons() {
  const { setUser } = useContext(AuthContext);
  const router = useRouter();

  const handleLogin = async (login: string) => {
    const user = await loginUser(login, "fake");
    setUser(user);
    router.push("/profile");
    router.refresh();
  };

  return (
    <>
      {loginableFakeUsers.map((u) => (
        <button
          key={u.login}
          onClick={() => handleLogin(u.login)}
          className="px-2 py-0.5 rounded bg-yellow-900/10 hover:bg-yellow-900/20 font-semibold border border-yellow-700/30"
        >
          Login as {u.login} <span className="opacity-60">({u.role})</span>
        </button>
      ))}
    </>
  );
}
