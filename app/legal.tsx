import Link from "next/link";
import type { ReactNode } from "react";

type LegalLocale = "zh" | "en";

export default function Legal({ locale, title, children }: { locale: LegalLocale; title: string; children: ReactNode }) {
  const zh = locale === "zh";
  const home = zh ? "/" : "/en/";
  const privacy = zh ? "/privacy/" : "/en/privacy/";
  const terms = zh ? "/terms/" : "/en/terms/";
  const alternate = zh
    ? title === "隱私權政策" ? "/en/privacy/" : "/en/terms/"
    : title === "Privacy Policy" ? "/privacy/" : "/terms/";

  return <main lang={zh ? "zh-Hant" : "en"}>
    <nav className="nav">
      <Link className="brand" href={home}><span className="brandMark">P</span><span>Privacy File Toolbox</span></Link>
      <Link className="language" href={alternate} hrefLang={zh ? "en" : "zh-Hant"}>{zh ? "English" : "繁體中文"}</Link>
    </nav>
    <article className="legal"><h1>{title}</h1>{children}<p><small>{zh ? "最後更新：2026 年 7 月 23 日" : "Last updated: July 23, 2026"}</small></p></article>
    <footer><span>Privacy File Toolbox · JustinLin099</span><nav aria-label={zh ? "法律資訊" : "Legal"}><Link href={privacy}>{zh ? "隱私權政策" : "Privacy"}</Link><span aria-hidden="true"> · </span><Link href={terms}>{zh ? "使用條款" : "Terms"}</Link></nav><a href="https://github.com/JustinLin099">GitHub ↗</a></footer>
  </main>;
}
