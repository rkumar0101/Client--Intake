import { redirect } from "next/navigation";
import DashboardClient from "@/components/ui/dashboard-client";
import { isLoggedIn } from "@/lib/auth";

export default async function DashboardPage() {
  const loggedIn = await isLoggedIn();

  if (!loggedIn) {
    redirect("/login");
  }

  return <DashboardClient />;
}