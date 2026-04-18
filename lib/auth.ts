import { createHmac, timingSafeEqual } from "crypto";

import { cookies } from "next/headers";

const ADMIN_COOKIE_NAME = "agency-admin-session";

function getAdminSecret() {
  return process.env.ADMIN_SESSION_SECRET || "change-me-before-production";
}

export function createSessionToken(email: string) {
  const payload = JSON.stringify({
    email,
    issuedAt: Date.now(),
  });

  const encodedPayload = Buffer.from(payload).toString("base64url");
  const signature = createHmac("sha256", getAdminSecret())
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(token?: string | null) {
  if (!token) return null;
  const [encodedPayload, signature] = token.split(".");
  if (!encodedPayload || !signature) return null;

  const expectedSignature = createHmac("sha256", getAdminSecret())
    .update(encodedPayload)
    .digest("base64url");

  const signatureMatch = timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature),
  );

  if (!signatureMatch) return null;

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as {
      email: string;
      issuedAt: number;
    };
    return payload;
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

export async function setAdminSession(email: string) {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, createSessionToken(email), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}
