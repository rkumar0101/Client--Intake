import crypto from "crypto";
import { cookies } from "next/headers";
import { COOKIE_NAME } from "./constants";

function signValue(value: string) {
  const secret = process.env.SESSION_SECRET || "dev-secret";
  return crypto.createHmac("sha256", secret).update(value).digest("hex");
}

export async function createSessionCookie() {
  const value = "logged_in";
  const signature = signValue(value);
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, `${value}.${signature}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function isLoggedIn() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(COOKIE_NAME)?.value;

  if (!raw) return false;

  const [value, signature] = raw.split(".");
  if (!value || !signature) return false;

  return signValue(value) === signature;
}