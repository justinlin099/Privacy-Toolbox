export type Category = {
  key: string;
  href: string;
  icon: string;
  title: { zh: string; en: string };
  description: { zh: string; en: string };
  examples: { zh: string; en: string };
  phase: number;
};

export const categories: Category[] = [
  { key: "pdf", href: "https://pdf.justinl.in", icon: "PDF", title: { zh: "PDF 工具", en: "PDF Tools" }, description: { zh: "轉檔、合併、分割、壓縮、上鎖與浮水印。", en: "Convert, merge, split, compress, protect, and watermark PDFs." }, examples: { zh: "PDF 轉圖片 · 圖片轉 PDF · 合併 PDF", en: "PDF to image · Image to PDF · Merge PDF" }, phase: 1 },
  { key: "image", href: "https://image.justinl.in", icon: "IMG", title: { zh: "圖片工具", en: "Image Tools" }, description: { zh: "壓縮、轉檔、縮放、裁切與本機 AI。", en: "Compress, convert, resize, crop, and use local AI." }, examples: { zh: "圖片壓縮 · 格式轉換 · 去背", en: "Image compressor · Converter · Background removal" }, phase: 1 },
  { key: "document", href: "https://document.justinl.in", icon: "DOC", title: { zh: "文件工具", en: "Document Tools" }, description: { zh: "處理 DOCX、PPT、XLS 與 Markdown。", en: "Work with DOCX, PPT, XLS, and Markdown." }, examples: { zh: "文件預覽 · Markdown 轉換", en: "Document preview · Markdown conversion" }, phase: 3 },
  { key: "developer", href: "https://dev.justinl.in", icon: "{ }", title: { zh: "開發者工具", en: "Developer Tools" }, description: { zh: "JSON、Base64、雜湊、JWT 與 URL 工具。", en: "JSON, Base64, hashing, JWT, and URL tools." }, examples: { zh: "JSON 格式化 · Base64 · UUID", en: "JSON formatter · Base64 · UUID" }, phase: 1 },
  { key: "text", href: "https://text.justinl.in", icon: "TXT", title: { zh: "文字工具", en: "Text Tools" }, description: { zh: "統計、轉換、排序、移除重複內容與文字差異。", en: "Count, transform, sort, deduplicate, and compare text." }, examples: { zh: "字數統計 · 大小寫 · 文字 Diff", en: "Text counter · Case converter · Text diff" }, phase: 2 },
  { key: "media", href: "https://media.justinl.in", icon: "▶", title: { zh: "影音工具", en: "Media Tools" }, description: { zh: "透過 FFmpeg.wasm 在瀏覽器處理影音。", en: "Process video and audio locally with FFmpeg.wasm." }, examples: { zh: "影片壓縮 · MP4 轉 GIF · 音訊裁切", en: "Video compression · MP4 to GIF · Audio trim" }, phase: 3 },
  { key: "utility", href: "https://utility.justinl.in", icon: "＋", title: { zh: "實用工具", en: "Utility Tools" }, description: { zh: "QR Code、密碼、單位與網站產生器。", en: "QR, password, unit, and website generators." }, examples: { zh: "QR Code · 密碼 · 單位換算", en: "QR code · Password · Unit converter" }, phase: 1 },
];
