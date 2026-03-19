import { google } from "googleapis";
import { FORM_ROW_ID, FORM_SHEET_NAME } from "./constants";
import { getAuthorizedOAuthClient } from "./google-oauth";

type SavedSubmission = {
  formData: Record<string, string>;
  uploads: Record<string, unknown>;
  completion: number;
  updatedAt: string | null;
};

function getSheetsClient() {
  const auth = getAuthorizedOAuthClient();

  return google.sheets({
    version: "v4",
    auth,
  });
}

export async function getSavedSubmission(): Promise<SavedSubmission> {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;

  if (!spreadsheetId) {
    throw new Error("Missing GOOGLE_SHEET_ID in environment variables.");
  }

  const sheets = getSheetsClient();

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${FORM_SHEET_NAME}!A2:D2`,
  });

  const row = res.data.values?.[0];

  if (!row) {
    return {
      formData: {},
      uploads: {},
      completion: 0,
      updatedAt: null,
    };
  }

  const dataJson = row[1] || "{}";
  const completion = Number(row[2] || 0);
  const updatedAt = row[3] || null;

  let parsed: { formData?: Record<string, string>; uploads?: Record<string, unknown> } =
    {};

  try {
    parsed = JSON.parse(dataJson);
  } catch {
    parsed = {};
  }

  return {
    formData: parsed.formData || {},
    uploads: parsed.uploads || {},
    completion,
    updatedAt,
  };
}

export async function saveSubmission(params: {
  formData: Record<string, string>;
  uploads: Record<string, unknown>;
  completion: number;
}) {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;

  if (!spreadsheetId) {
    throw new Error("Missing GOOGLE_SHEET_ID in environment variables.");
  }

  const sheets = getSheetsClient();
  const updatedAt = new Date().toISOString();

  const dataJson = JSON.stringify({
    formData: params.formData,
    uploads: params.uploads,
  });

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `${FORM_SHEET_NAME}!A2:D2`,
    valueInputOption: "RAW",
    requestBody: {
      values: [[FORM_ROW_ID, dataJson, String(params.completion), updatedAt]],
    },
  });

  return { updatedAt };
}