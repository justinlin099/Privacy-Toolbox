import type { Metadata } from "next";
import Legal from "../../legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  alternates: { canonical: "/en/terms/", languages: { "zh-Hant": "/terms/", en: "/en/terms/" } },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <Legal locale="en" title="Terms of Use">
    <h2>Browser utility software</h2><p>The toolbox is provided as-is without a guarantee that every file, format, browser, or device will be supported.</p>
    <h2>Your responsibility</h2><p>Keep original copies of important files, verify every downloaded result, and process only content you have the right to use. Do not rely on these tools as the only copy of a document.</p>
    <h2>Availability</h2><p>Tools, limits, routes, and third-party browser runtimes may change as compatibility, security, and licensing requirements evolve.</p>
  </Legal>;
}
