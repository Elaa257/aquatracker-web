"use client"
import { useAuth } from "@/hooks/useAuth";
import { redirect } from "next/navigation";
import { SubmitEvent } from "react";

export default function LoginForm() {
    const { login } = useAuth();
    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = {
            email: formData.get("email") as string,
            password: formData.get("password") as string,
        };
        console.log("Form data submitted:", data);
        await login(data.email, data.password);
        redirect("/profile");
    };

    return (
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
            <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Swim Club Login</h1>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-300"
                        placeholder="you@example.com"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Password</label>
                    <input
                        type="password"
                        name="password"
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-300"
                        placeholder="••••••••"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition"
                >
                    Login
                </button>
            </form>
            <div className="mt-6 text-center text-gray-500 text-sm">
                <span>Need help? Contact your swim club trainer.</span>
            </div>
        </div>
    );
}