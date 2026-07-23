import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import PwaRegister from "./pwa-register";
import "./globals.css";
import "./liquid-glass.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tools.justinl.in"),
  title: { default: "Privacy File Toolbox", template: "%s · Privacy File Toolbox" },
  description: "Free browser-based PDF, image, document, developer, text, media, and utility tools. Files stay on your device.",
  applicationName: "Privacy File Toolbox",
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/", languages: { "zh-Hant": "/", en: "/en/" } },
  openGraph: { title: "Privacy File Toolbox", description: "Useful tools that process files directly in your browser.", url: "/", siteName: "Privacy File Toolbox", type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f7f7f4" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="zh-Hant"><body><PwaRegister />{children}</body></html>;
}
