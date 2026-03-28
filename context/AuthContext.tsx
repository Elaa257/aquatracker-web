"use client";
import { acceptPrivacy, loginUser, logoutUser, registerUser } from "@/lib/actions";
import { decodeToken, getClientToken } from "@/lib/decode";
import { User } from "@/types/user";
import { useRouter } from "next/navigation";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext<{
  user: User | null;
  loading: boolean;
  error: string | null;
  isSignedIn: boolean;
  requiresAcceptance: boolean;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  login: (login_name: string, password: string) => Promise<void>;
  acceptDatenschutz: () => Promise<void>;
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
  requiresAcceptance: false,
  setUser: () => {},
  login: async () => {},
  acceptDatenschutz: async () => {},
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
  const [requiresAcceptance, setRequiresAcceptance] = useState(false);
  const [pendingToken, setPendingToken] = useState<string | null>(null);
  const router = useRouter();

  const login = async (login_name: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await loginUser(login_name, password);
      if (result && "requiresAcceptance" in result && result.requiresAcceptance) {
        setPendingToken(result.pendingToken);
        setRequiresAcceptance(true);
        return;
      }
      setUser(result);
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

  const acceptDatenschutz = async () => {
    if (!pendingToken) return;
    setLoading(true);
    setError(null);
    try {
      const user = await acceptPrivacy(pendingToken);
      setRequiresAcceptance(false);
      setPendingToken(null);
      setUser(user);
      setIsSignedIn(true);
    } catch {
      setError("Fehler beim Speichern der Zustimmung. Bitte erneut versuchen.");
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
    const token = getClientToken();
    if (token) {
      const decoded = decodeToken(token);
      if (decoded) {
        setUser({
          login_name: decoded.login_name,
          display_name: decoded.display_name,
          userId: decoded.userId,
          role: decoded.role,
        });
        console.log(decoded);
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
        requiresAcceptance,
        setUser,
        login,
        acceptDatenschutz,
        signUp,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
