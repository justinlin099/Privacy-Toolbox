import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("hub declares every independent production domain", () => {
  const source = readFileSync(new URL("../app/categories.ts", import.meta.url), "utf8");
  for (const host of ["pdf", "image", "document", "dev", "text", "media", "utility"]) assert.match(source, new RegExp(`https://${host}\\.justinl\\.in`));
});

test("GitHub Pages custom domain matches the hub", () => {
  assert.equal(readFileSync(new URL("../public/CNAME", import.meta.url), "utf8").trim(), "tools.justinl.in");
});

test("localized legal pages are noindex and excluded from the sitemap", () => {
  for (const path of ["../app/privacy/page.tsx", "../app/terms/page.tsx", "../app/en/privacy/page.tsx", "../app/en/terms/page.tsx"]) {
    const source = readFileSync(new URL(path, import.meta.url), "utf8");
    assert.match(source, /robots:\s*\{\s*index: false, follow: true\s*\}/);
    assert.match(source, /"zh-Hant"/);
    assert.match(source, /\ben\s*:/);
  }
  const sitemap = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");
  assert.doesNotMatch(sitemap, /["'`]\/?(?:privacy|terms)\/?["'`]/);
});
