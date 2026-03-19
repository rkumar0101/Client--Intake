import { google } from "googleapis";
import { GOOGLE_SCOPES } from "./constants";

export function getOAuthClient() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );
}

export function getGoogleAuthUrl() {
  const client = getOAuthClient();

  return client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    include_granted_scopes: true,
    scope: GOOGLE_SCOPES,
  });
}

export function getAuthorizedOAuthClient() {
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

  if (!refreshToken) {
    throw new Error(
      "Missing GOOGLE_REFRESH_TOKEN. Open /google-connect, complete consent, copy the refresh token, add it to .env.local or Vercel env vars, then restart."
    );
  }

  const client = getOAuthClient();
  client.setCredentials({
    refresh_token: refreshToken,
  });

  return client;
}