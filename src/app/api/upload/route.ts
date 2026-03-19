import { NextResponse } from "next/server";
import { isLoggedIn } from "@/lib/auth";
import { uploadImageBufferToDrive } from "@/lib/google-drive";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  const loggedIn = await isLoggedIn();

  if (!loggedIn) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const fileValue = formData.get("file");

    if (!fileValue || typeof fileValue === "string") {
      return NextResponse.json(
        { message: "No file received." },
        { status: 400 }
      );
    }

    const file = fileValue as File;

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { message: "Only image uploads are allowed." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploaded = await uploadImageBufferToDrive({
      buffer,
      fileName: file.name,
      mimeType: file.type,
    });

    return NextResponse.json({
      item: {
        name: uploaded.name,
        size: file.size,
        type: file.type,
        previewUrl: uploaded.previewUrl,
        fileId: uploaded.fileId,
        driveUrl: uploaded.driveUrl,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to upload image.";

    return NextResponse.json({ message }, { status: 500 });
  }
}