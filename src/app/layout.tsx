import type { Metadata } from "next";
import {
  spaceGrotesk,
  plusJakarta,
  anton,
  syne,
  cormorant,
  sora,
  jetbrainsMono,
  unbounded,
  manrope,
} from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: "Your Name — Developer Portfolio Template",
  description:
    "Developer portfolio template for Your Name — Your Degree student in Your City. Your personal tagline goes here.",
  keywords: [
    "Your Name",
    "Developer Portfolio",
    "Portfolio Template",
    "Your Degree",
    "Sample Project",
  ],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Your Name — Developer Portfolio Template",
    description:
      "Your Degree student, aspiring software engineer, and builder.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Name — Developer Portfolio Template",
    description:
      "Your Degree student, aspiring software engineer, and builder.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${anton.variable} ${syne.variable} ${cormorant.variable} ${sora.variable} ${jetbrainsMono.variable} ${unbounded.variable} ${manrope.variable} dark`}
    >
      <body className="min-h-screen bg-[#05070d] text-slate-100 antialiased selection:bg-blue-500/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
