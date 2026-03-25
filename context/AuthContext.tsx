"use client";
import { loginUser, logoutUser, registerUser } from "@/lib/actions";
import { decodeToken, getClientToken } from "@/lib/decode";
import { User } from "@/types/user";
import { useRouter } from "next/navigation";
import { createContext, useEffect, useRef, useState } from "react";

export const AuthContext = createContext<{
  user: User | null;
  loading: boolean;
  error: string | null;
  isSignedIn: boolean;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  login: (login_name: string, password: string) => Promise<void>;
  signUp: (
    login_name: string,
    display_name: string,
    password: string,
    role: string,
    hasAccepted: boolean,
  ) => Promise<void>;
  logout: () => Promise<void>;
}>({
  user: null,
  loading: false,
  error: null,
  isSignedIn: false,
  setUser: () => {},
  login: async () => {},
  signUp: async () => {},
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const router = useRouter();

  const initializedRef = useRef(false);

  const login = async (login_name: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const user = await loginUser(login_name, password);
      setUser(user);
      setIsSignedIn(true);
    } catch (e) {
      console.error("[LOGIN] failed:", e);
      if (e instanceof TypeError && e.message.includes("fetch")) {
        setError("Server nicht erreichbar. Bitte später erneut versuchen.");
      } else if (e instanceof Error && e.message.includes("[401]")) {
        setError("Benutzername oder Passwort falsch.");
      } else {
        setError("Anmeldung fehlgeschlagen. Bitte erneut versuchen.");
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);
    try {
      await logoutUser();
      setUser(null);
      setIsSignedIn(false);
      router.replace("/login");
    } catch {
      setError("Logout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (
    login_name: string,
    display_name: string,
    password: string,
    role: string,
    hasAccepted: boolean,
  ) => {
    setLoading(true);
    setError(null);
    try {
      const user = await registerUser({
        login_name: login_name,
        display_name: display_name,
        password: password,
        role: role,
        hasAccepted: hasAccepted,
      });
      setUser(user);
      setIsSignedIn(true);
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const token = getClientToken();
    if (token) {
      const decoded = decodeToken(token);
      if (decoded) {
        setUser({
          login_name: decoded.loginName,
          display_name: decoded.displayName,
          userId: decoded.userId,
          role: decoded.role,
        });
        setIsSignedIn(true);
      }
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        isSignedIn,
        setUser,
        login: login,
        signUp,
        logout: logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
