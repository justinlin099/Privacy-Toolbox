import type { Metadata } from "next";
import Hub from "../hub";

export const metadata: Metadata = { title: "Private browser tools", description: "Free PDF, image, document, developer, text, media, and utility tools that run locally in your browser.", alternates: { canonical: "/en/", languages: { "zh-Hant": "/", en: "/en/" } } };
export default function Page() { return <Hub locale="en" />; }
