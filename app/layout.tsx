import type { Metadata } from "next";
import "./globals.css";
import { LibraryAccessProvider } from "./library-access";

const SITE_URL = "https://fabiorola.com";
const TITLE = "Fábio Rola — Automações e produtos com IA";
const DESCRIPTION =
  "Aprende a criar automações e produtos com IA, do zero e para problemas reais. Sem hype — só o que funciona.";
const OG_IMAGE = "/og-fabiorola.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Fábio Rola",
    locale: "pt_PT",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Fábio Rola — Automações e produtos com IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon-fr.svg",
    shortcut: "/favicon-fr.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT">
      <body><LibraryAccessProvider>{children}</LibraryAccessProvider></body>
    </html>
  );
}
