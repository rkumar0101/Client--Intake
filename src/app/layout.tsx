import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Client Intake Portal",
  description: "Client form portal for website content and images",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}