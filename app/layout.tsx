import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Glomark — Marketing, Media & Branding Agency",
    template: "%s",
  },
  icons: {
    icon: "/brand/glomark-symbol.svg",
    shortcut: "/brand/glomark-symbol.svg",
    apple: "/brand/glomark-symbol.svg",
  },
};

// Next.js requires a root layout, but <html>/<body> are rendered by
// components/HtmlShell.tsx so the `lang` attribute can differ per language.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
