import { NextResponse } from "next/server";
import { getOAuthClient } from "@/lib/google-oauth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function htmlPage(content: string) {
  return new NextResponse(
    `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Google Connect Result</title>
    <style>
      body {
        margin: 0;
        font-family: Arial, Helvetica, sans-serif;
        background: #09090b;
        color: #fafafa;
      }
      .wrap {
        max-width: 860px;
        margin: 40px auto;
        padding: 24px;
      }
      .card {
        border: 1px solid rgba(255,255,255,0.1);
        background: rgba(255,255,255,0.04);
        border-radius: 24px;
        padding: 24px;
      }
      code, pre {
        background: rgba(255,255,255,0.06);
        border-radius: 12px;
      }
      pre {
        padding: 16px;
        overflow: auto;
        white-space: pre-wrap;
        word-break: break-word;
      }
      .ok {
        color: #86efac;
      }
      .bad {
        color: #fca5a5;
      }
      a {
        color: #93c5fd;
      }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="card">
        ${content}
      </div>
    </div>
  </body>
</html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    }
  );
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const error = url.searchParams.get("error");

  if (error) {
    return htmlPage(`
      <h1 class="bad">Google connection failed</h1>
      <p>Error from Google: <strong>${error}</strong></p>
      <p>Go back to <a href="/google-connect">/google-connect</a> and try again.</p>
    `);
  }

  if (!code) {
    return htmlPage(`
      <h1 class="bad">Missing code</h1>
      <p>No authorization code was returned by Google.</p>
    `);
  }

  try {
    const client = getOAuthClient();
    const { tokens } = await client.getToken(code);

    const refreshToken = tokens.refresh_token || "";
    const accessToken = tokens.access_token || "";

    return htmlPage(`
      <h1 class="ok">Google connected</h1>
      <p>Now do this:</p>
      <ol>
        <li>Copy the refresh token below</li>
        <li>Paste it into <strong>GOOGLE_REFRESH_TOKEN</strong> in <code>.env.local</code></li>
        <li>Restart the dev server</li>
      </ol>

      <p><strong>Refresh token</strong></p>
      <pre>${refreshToken || "No refresh token returned. Revoke app access in your Google account and run the connect flow again."}</pre>

      <p><strong>Access token</strong></p>
      <pre>${accessToken}</pre>

      <p><a href="/dashboard">Go to dashboard</a></p>
    `);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown callback error";

    return htmlPage(`
      <h1 class="bad">Token exchange failed</h1>
      <pre>${message}</pre>
    `);
  }
}