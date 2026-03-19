import { NextResponse } from "next/server";
import { isLoggedIn } from "@/lib/auth";
import { getSavedSubmission, saveSubmission } from "@/lib/google-sheets";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const loggedIn = await isLoggedIn();

  if (!loggedIn) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await getSavedSubmission();
    return NextResponse.json(data);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load saved form data.";

    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const loggedIn = await isLoggedIn();

  if (!loggedIn) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();

    const formData =
      body?.formData && typeof body.formData === "object" ? body.formData : {};

    const uploads =
      body?.uploads && typeof body.uploads === "object" ? body.uploads : {};

    const completion = Number(body?.completion || 0);

    const result = await saveSubmission({
      formData,
      uploads,
      completion,
    });

    return NextResponse.json({
      ok: true,
      updatedAt: result.updatedAt,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save form data.";

    return NextResponse.json({ message }, { status: 500 });
  }
}