export default function GoogleConnectPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-10">
      <div className="w-full rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
        <h1 className="text-3xl font-semibold text-white">Connect Google</h1>
        <p className="mt-3 text-sm text-zinc-400">
          Do this once to get the refresh token for Google Drive uploads and
          Google Sheets save/load.
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">
          <p>Steps:</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>Click the button below</li>
            <li>Login with your Google account</li>
            <li>Allow access</li>
            <li>Copy the refresh token from the callback page</li>
            <li>Paste it into <code>.env.local</code> as <code>GOOGLE_REFRESH_TOKEN</code></li>
            <li>Restart the dev server</li>
          </ol>
        </div>

        <a
          href="/api/google/connect"
          className="mt-6 inline-flex rounded-2xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-400"
        >
          Connect Google Account
        </a>
      </div>
    </main>
  );
}