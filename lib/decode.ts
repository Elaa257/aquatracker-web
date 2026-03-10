"use client";

export const decodeToken = (token: string) => {
    try {
        const payload = token.split(".")[1];
        const decoded = atob(payload);
        return JSON.parse(decoded);
    } catch (error) {
        console.error("Error decoding token:", error);
        return null;
    }
}

export const getClientToken = () => {
    const token = document.cookie.split(";")
    .find(cookie => cookie.trim().startsWith("client="))?.split("=")[1];
    if (!token) return null;
    return token;
}