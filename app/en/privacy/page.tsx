import type { Metadata } from "next";
import Legal from "../../legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/en/privacy/", languages: { "zh-Hant": "/privacy/", en: "/en/privacy/" } },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <Legal locale="en" title="Privacy Policy">
    <h2>Files and text you process</h2><p>The hub does not process files. Category tools process selected files or entered text in browser memory. A tool may use device-local IndexedDB only after explaining the cache and providing a clear removal action.</p>
    <h2>Network requests</h2><p>Application servers must not receive filenames, file contents, extracted text, passwords, signatures, document metadata, or generated results. Static assets, consent management, analytics, and advertising may make separate requests, but those requests must not contain processed data.</p>
    <h2>Storage and cleanup</h2><p>Closing or reloading a tool clears in-memory work. Downloads remain on your device. Service workers may cache public application assets, never private documents.</p>
    <h2>Contact</h2><p>The project is maintained by JustinLin099. Use the GitHub link in the footer to report a privacy concern, and never include confidential content in a public issue.</p>
  </Legal>;
}
