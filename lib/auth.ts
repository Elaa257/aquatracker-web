"use server";

import { NextResponse } from "next/server";
import { apiClient } from "@/lib/api/client";
import { clearSession, getToken } from "./sessions";

export const protect = async () => {
  const token = await getToken();
  if (!token) {
    throw new Error("No session token found");
  }

  // check if token is expired
  const payload = token.split(".")[1];
  const decoded = JSON.parse(atob(payload));
  const currentTime = Math.floor(Date.now() / 1000);
  if (decoded.exp < currentTime) {
    await clearSession();
    throw new Error("Session expired");
  }

  if (process.env.USE_FAKE_API === "true") {
    return NextResponse.next();
  }

  try {
    const res = await apiClient("/auth/verify", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 30 },
    });
    if (res.ok) {
      return NextResponse.next();
    } else {
      await clearSession();
      throw new Error("Invalid session");
    }
  } catch {
    await clearSession();
    throw new Error("Failed to fetch user data");
  }
};
