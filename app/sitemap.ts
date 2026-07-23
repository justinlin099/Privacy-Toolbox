import type { MetadataRoute } from "next";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap { return ["", "/en/"].map(path => ({ url: `https://tools.justinl.in${path || "/"}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: path ? .7 : 1 })); }
