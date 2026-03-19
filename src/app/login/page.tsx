import { redirect } from "next/navigation";
import LoginForm from "@/components/ui/login-form";
import { isLoggedIn } from "@/lib/auth";

export default async function LoginPage() {
  const loggedIn = await isLoggedIn();

  if (loggedIn) {
    redirect("/dashboard");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-10">
      <div className="grid w-full overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hidden min-h-[720px] flex-col justify-between bg-gradient-to-br from-blue-600/20 via-transparent to-emerald-500/10 p-10 lg:flex">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-blue-300">
              Client Portal
            </p>
            <h1 className="mt-4 max-w-lg text-5xl font-semibold leading-tight">
              Collect website content, pricing, images, trainers, reviews, and social details in one place.
            </h1>
            <p className="mt-5 max-w-md text-base text-zinc-300">
              This portal is built for clients to fill the exact data needed for the website build.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-medium text-white">What the client can fill here</p>
              <p className="mt-2 text-sm text-zinc-400">
                Business details, plans, timings, trainers, testimonials, gallery images, social handles, and more.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-medium text-white">What happens next</p>
              <p className="mt-2 text-sm text-zinc-400">
                In the next phase, the data will save to Google Sheets and the uploaded images will go directly to your Google Drive.
              </p>
            </div>
          </div>
        </div>

        <div className="min-h-[720px] p-8 lg:p-10">
          <div className="flex h-full items-center justify-center rounded-[28px] border border-white/10 bg-zinc-950/70 p-6">
            <div className="w-full max-w-md">
              <h2 className="text-3xl font-semibold">Login</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Use the fixed username and password from your <code>.env.local</code>.
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
                <p>
                  Username key: <span className="font-semibold">FIXED_LOGIN_USERNAME</span>
                </p>
                <p className="mt-1">
                  Password key: <span className="font-semibold">FIXED_LOGIN_PASSWORD</span>
                </p>
              </div>

              <LoginForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}