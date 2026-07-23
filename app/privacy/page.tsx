import type { Metadata } from "next";
import Legal from "../legal";

export const metadata: Metadata = {
  title: "隱私權政策",
  alternates: { canonical: "/privacy/", languages: { "zh-Hant": "/privacy/", en: "/en/privacy/" } },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <Legal locale="zh" title="隱私權政策">
    <h2>你處理的檔案與文字</h2><p>工具總入口不會處理檔案。各分類工具會在瀏覽器記憶體中處理你選擇的檔案或輸入的文字；只有在工具清楚說明並提供刪除方式時，才會使用裝置端 IndexedDB。</p>
    <h2>網路請求</h2><p>應用程式伺服器不得接收檔名、檔案內容、擷取文字、密碼、簽名、文件中繼資料或產生結果。靜態資產、同意聲明、分析與廣告可能各自發出網路請求，但不得包含你處理的資料。</p>
    <h2>儲存與清除</h2><p>關閉或重新載入工具會清除記憶體內工作；已下載的結果會留在你的裝置。Service Worker 只可快取公開應用程式檔案，不得快取私人文件。</p>
    <h2>聯絡方式</h2><p>專案維護者為 JustinLin099；可透過頁尾 GitHub 連結回報隱私問題，請勿在公開 issue 附上機密內容。</p>
  </Legal>;
}
