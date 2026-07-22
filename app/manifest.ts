import type { MetadataRoute } from "next";
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Privacy File Toolbox", short_name: "Toolbox", description: "Private browser-based file and utility tools.", start_url: "/", display: "standalone", background_color: "#f7f7f4", theme_color: "#f7f7f4", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
