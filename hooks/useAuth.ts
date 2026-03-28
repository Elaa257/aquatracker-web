"use client";
import { AuthContext } from "@/context/AuthContext";
import { useContext } from "react";

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  const { user, loading, error, isSignedIn, requiresAcceptance, login, logout, signUp, acceptDatenschutz } = context;

  return { user, loading, error, isSignedIn, requiresAcceptance, signUp, login, logout, acceptDatenschutz };
}
