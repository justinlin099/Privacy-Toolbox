import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const mainlandTerms = ["在線", "本地", "保存", "添加", "點擊", "生成", "質量", "視頻", "內存", "分辨率", "壓縮包", "用戶", "程序", "軟件", "信息", "默認", "高級", "登錄", "帳戶", "像素", "損壞", "渲染", "去重", "查看", "追加", "抽出", "抽取"];
const simplifiedMarkers = [..."这个们为与发后仅从还对过会无页开关现经间导压损内网载处输选删图设质视频语码请该应将线东样实体门项标签题数据户认录术动务备产业广"];

function sourceText(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return sourceText(path);
    return /\.(?:ts|tsx|mjs)$/.test(entry.name) ? [readFileSync(path, "utf8")] : [];
  }).join("\n");
}

test("Traditional Chinese toolbox copy uses Taiwan wording", () => {
  const source = sourceText(join(process.cwd(), "app"));
  for (const term of mainlandTerms) assert.equal(source.includes(term), false, `zh-TW copy contains mainland wording: ${term}`);
  for (const marker of simplifiedMarkers) assert.equal(source.includes(marker), false, `zh-TW copy contains simplified marker: ${marker}`);
});
