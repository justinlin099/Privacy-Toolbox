import type { Metadata } from "next";
import Legal from "../legal";

export const metadata: Metadata = {
  title: "使用條款",
  alternates: { canonical: "/terms/", languages: { "zh-Hant": "/terms/", en: "/en/terms/" } },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <Legal locale="zh" title="使用條款">
    <h2>瀏覽器實用工具</h2><p>本工具箱依現況提供，不保證每一種檔案、格式、瀏覽器或裝置都能處理。</p>
    <h2>你的責任</h2><p>請保留重要檔案原始副本、檢查每一個下載結果，並且只處理你有權使用的內容。請勿把本站當成文件的唯一備份。</p>
    <h2>功能變更</h2><p>為改善相容性、安全性與授權合規，工具、限制、網址與第三方瀏覽器執行元件可能變更。</p>
  </Legal>;
}
