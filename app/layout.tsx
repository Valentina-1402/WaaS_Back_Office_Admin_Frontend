import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "@/lib/providers";
import { Toaster } from "sonner";
import { NuqsAdapter } from "nuqs/adapters/next";
import { Suspense } from "react";
import InactivityHandler from "@/components/inactivity-handler";

export const metadata: Metadata = {
  title: "Embedly WAAS",
  description: "Embedly WAAS Admin",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body>
        <Providers>
          <NuqsAdapter>
            <Suspense>{children}</Suspense>
          </NuqsAdapter>
        </Providers>
        <Toaster position="top-right" richColors closeButton />
      </body>
      <InactivityHandler />
    </html>
  );
}
