import type { Metadata, Viewport } from "next";
import "./globals.css";
import Provider from "@/provider";
import { primary, secondary } from "./fonts";
import { Toaster } from "sonner";
import NextTopLoader from "nextjs-toploader";

export const metadata: Metadata = {
  title: {
    default: "Jetrique Dashboard",
    template: "%s | Jetrique",
  },
  description:
    "Jetrique — production-grade private plane ticket booking dashboard.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ),
  robots: { index: false, follow: false },
  icons: {
    icon: [
      {
        url: "/images/branding/favicon-dark.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/branding/favicon-light.svg",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    shortcut: "/images/branding/favicon-dark.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FCFBF7" },
    { media: "(prefers-color-scheme: dark)", color: "#212120" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${primary.variable} ${secondary.variable} antialiased`}>
        <Provider>
          <NextTopLoader color="var(--primary)" showSpinner={false} />
          <Toaster position="top-center" richColors />
          {children}
        </Provider>
      </body>
    </html>
  );
}
