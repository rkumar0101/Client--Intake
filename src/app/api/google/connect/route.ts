import { NextResponse } from "next/server";
import { getGoogleAuthUrl } from "@/lib/google-oauth";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = getGoogleAuthUrl();
  return NextResponse.redirect(url);
}