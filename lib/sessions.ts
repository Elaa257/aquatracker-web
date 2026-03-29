import { cookies } from "next/headers";

export async function getToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) throw new Error("No session token found");
  return token;
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  cookieStore.delete("client");
}

export async function getSession() {
  try {
    const token = await getToken();
    const isSignedIn = !!token;
    return { isSignedIn, token };
  } catch {
    return { isSignedIn: false, token: null };
  }
}
