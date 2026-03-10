"use client";
import { AuthContext } from "@/context/AuthContext";
import { decodeToken, getClientToken } from "@/lib/decode";
import { useContext, useEffect } from "react";

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    const { user, loading, error, login, logout, setUser, signUp } = context;
    useEffect(() => {
        const token = getClientToken();
        if (token) {
            const decoded = decodeToken(token);
            if (decoded) {
                setUser({email: decoded.email, first_name: decoded.first_name, last_name: decoded.last_name, userId: decoded.userId});
            }
        }
    }, [setUser]);
    return { user, loading, error, signUp, login, logout };
}