"use client";
import { AuthContext } from "@/context/AuthContext";
import { decodeToken, getClientToken } from "@/lib/decode";
import { useContext, useEffect } from "react";

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  const { user, loading, error, isSignedIn, login, logout, signUp, setUser } =
    context;

  return { user, loading, error, isSignedIn, signUp, login, logout };
}
