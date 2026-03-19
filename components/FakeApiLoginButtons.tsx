"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthContext";
import { loginUser } from "@/lib/actions";

const fakeUsers = [
  { label: "Rolanda20", login: "Rolanda20" },
  { label: "Arthur3",   login: "Arthur3"   },
  { label: "Ron4",      login: "Ron4"      },
  { label: "Ginny",     login: "Ginny"     },
];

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
      {fakeUsers.map((u) => (
        <button
          key={u.login}
          onClick={() => handleLogin(u.login)}
          className="px-2 py-0.5 rounded bg-yellow-900/10 hover:bg-yellow-900/20 font-semibold border border-yellow-700/30"
        >
          Login as {u.label}
        </button>
      ))}
    </>
  );
}
