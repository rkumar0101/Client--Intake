import { NextResponse } from "next/server";
import { createSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const username = String(body?.username || "");
    const password = String(body?.password || "");

    const validUsername = process.env.FIXED_LOGIN_USERNAME || "";
    const validPassword = process.env.FIXED_LOGIN_PASSWORD || "";

    if (username !== validUsername || password !== validPassword) {
      return NextResponse.json(
        { message: "Invalid username or password." },
        { status: 401 }
      );
    }

    await createSessionCookie();

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { message: "Unable to process login." },
      { status: 500 }
    );
  }
}