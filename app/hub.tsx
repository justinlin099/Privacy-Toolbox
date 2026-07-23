import Link from "next/link";
import { categories } from "./categories";

export default function Hub({ locale }: { locale: "zh" | "en" }) {
  const zh = locale === "zh";
  return <main className="liquid-site">
    <div className="ambient-backdrop" aria-hidden="true"><i/><i/><i/></div>
    <nav className="nav"><Link className="brand" href={zh ? "/" : "/en/"}><span className="brandMark"><b>J</b><small>TOOLS</small></span><span>Privacy File Toolbox</span></Link><Link className="language" href={zh ? "/en/" : "/"} aria-label={zh ? "Switch to English" : "切換為繁體中文"}><span className="globe" aria-hidden="true"/><span className="language-label">{zh ? "EN" : "繁中"}</span></Link></nav>
    <aside className="ad-slot ad-slot--top" aria-label={zh ? "廣告預留位置" : "Reserved advertisement area"}><span>{zh ? "橫幅廣告" : "Banner advertisement"}</span><small>970 × 90</small></aside>
    <section className="hero">
      <span className="eyebrow">{zh ? "100% 瀏覽器內處理" : "100% browser-side processing"}</span>
      <h1>{zh ? <>檔案留在你的裝置，<br /><em>工具直接在瀏覽器運作。</em></> : <>Your files stay on your device.<br /><em>The tools run in your browser.</em></>}</h1>
      <p>{zh ? "免費處理 PDF、圖片、文件、程式資料、文字與影音。不需帳號，不必把私人檔案交給未知伺服器。" : "Free tools for PDFs, images, documents, developer data, text, and media. No account and no upload to an unknown server."}</p>
      <div className="trust"><span>✓ {zh ? "不會上傳檔案" : "No file uploads"}</span><span>✓ {zh ? "靜態網站" : "Static websites"}</span><span>✓ {zh ? "支援離線安裝" : "Installable PWA"}</span></div>
    </section>
    <section className="catalog" aria-labelledby="catalog-title">
      <div className="sectionHead"><div><span>{zh ? "工具分類" : "Tool collections"}</span><h2 id="catalog-title">{zh ? "只載入你現在需要的工具" : "Load only the tools you need"}</h2></div><p>{zh ? "每一類都是獨立專案，避免開一個簡單工具時下載大型 PDF、AI 或影音程式。" : "Each collection is independent, so a small tool never downloads heavy PDF, AI, or media runtimes."}</p></div>
      <div className="grid">{categories.map(category => <a className="card" href={category.href} key={category.key}><div className={`icon icon--${category.key}`}>{category.icon}</div><div><span className="phase">PHASE {category.phase}</span><h3>{category.title[locale]}</h3><p>{category.description[locale]}</p><small>{category.examples[locale]}</small></div><b aria-hidden="true">↗</b></a>)}</div>
    </section>
    <aside className="ad-slot ad-slot--content" aria-label={zh ? "廣告預留位置" : "Reserved advertisement area"}><span>{zh ? "橫幅廣告" : "Banner advertisement"}</span><small>970 × 90</small></aside>
    <section className="privacy"><div className="shield">✓</div><div><span>{zh ? "Privacy first" : "Privacy first"}</span><h2>{zh ? "我們無法看到你處理的內容。" : "We cannot see what you process."}</h2><p>{zh ? "檔案只存在瀏覽器記憶體，或在你明確選擇時暫存在本機 IndexedDB。分析與廣告不得取得檔名、內容、密碼或文件中繼資料。" : "Files exist only in browser memory, or temporarily in local IndexedDB when you explicitly choose it. Analytics and ads never receive filenames, contents, passwords, or document metadata."}</p></div></section>
    <aside className="ad-slot ad-slot--footer" aria-label={zh ? "廣告預留位置" : "Reserved advertisement area"}><span>{zh ? "橫幅廣告" : "Banner advertisement"}</span><small>970 × 90</small></aside>
    <footer><Link className="brand footer-brand" href={zh ? "/" : "/en/"}><span className="brandMark"><b>J</b><small>TOOLS</small></span><span>Privacy File Toolbox</span></Link><p>© {new Date().getFullYear()} JustinLin099</p><nav aria-label={zh ? "法律資訊" : "Legal"}><Link href={zh ? "/privacy/" : "/en/privacy/"}>{zh ? "隱私權政策" : "Privacy"}</Link><span aria-hidden="true"> · </span><Link href={zh ? "/terms/" : "/en/terms/"}>{zh ? "使用條款" : "Terms"}</Link></nav><a href="https://github.com/JustinLin099">GitHub ↗</a></footer>
  </main>;
}
