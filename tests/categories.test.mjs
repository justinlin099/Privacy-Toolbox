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
