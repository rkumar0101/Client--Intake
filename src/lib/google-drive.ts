import { Readable } from "node:stream";
import { google } from "googleapis";
import { getAuthorizedOAuthClient } from "./google-oauth";

function sanitizeFileName(fileName: string) {
  return fileName.replace(/[^\w.-]+/g, "-");
}

export async function uploadImageBufferToDrive(params: {
  buffer: Buffer;
  fileName: string;
  mimeType: string;
}) {
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;

  if (!folderId) {
    throw new Error("Missing GOOGLE_DRIVE_FOLDER_ID in environment variables.");
  }

  const auth = getAuthorizedOAuthClient();
  const drive = google.drive({
    version: "v3",
    auth,
  });

  const finalName = `${Date.now()}-${sanitizeFileName(params.fileName)}`;

  const createRes = await drive.files.create({
    requestBody: {
      name: finalName,
      parents: [folderId],
    },
    media: {
      mimeType: params.mimeType,
      body: Readable.from(params.buffer),
    },
    fields: "id,name,webViewLink",
  });

  const fileId = createRes.data.id;

  if (!fileId) {
    throw new Error("Drive upload failed. File ID not returned.");
  }

  await drive.permissions.create({
    fileId,
    requestBody: {
      role: "reader",
      type: "anyone",
    },
  });

  const publicUrl = `https://drive.google.com/uc?export=view&id=${fileId}`;

  return {
    fileId,
    name: createRes.data.name || finalName,
    driveUrl: publicUrl,
    previewUrl: publicUrl,
    webViewLink: createRes.data.webViewLink || "",
  };
}