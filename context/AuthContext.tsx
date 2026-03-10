"use client";
import { loginUser, logoutUser, registerUser } from "@/lib/actions";
import { User } from "@/types/user";
import { createContext, useState } from "react";


export const AuthContext = createContext<{
    user: User | null;
    loading: boolean;
    error: string | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    login: (email: string, password: string) => Promise<void>;
    signUp: (email: string, password: string, firstName: string, lastName: string) => Promise<void>;
    logout: () => Promise<void>;
}>({
    user: null,
    loading: false,
    error: null,
    setUser: () => { },
    login: async () => { },
    signUp: async () => { },
    logout: async () => { },
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const login = async (email: string, password: string) => {
        setLoading(true);
        setError(null);
        try {
            await loginUser(email, password);
        } catch (err) {
            setError("Login failed. Please check your credentials.");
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
        } catch (err) {
            setError("Logout failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const signUp = async (email: string, password: string, firstName: string, lastName: string) => {
        setLoading(true);
        setError(null);
        try {
            await registerUser({
                email,
                password,
                first_name: firstName,
                last_name: lastName,
            });
        } catch (err) {
            setError("Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }
    return (<AuthContext.Provider value={{ user, loading, error, setUser, login: login, signUp, logout: logout }}>
        {children}
    </AuthContext.Provider>);
}