import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fábio Rola — Automações e produtos com IA",
  description: "Aprende a criar automações e produtos com IA, do zero e para problemas reais.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
