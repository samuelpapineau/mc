import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/contact", "/terms", "/privacy", "/disclaimer"].map((p) => ({
    url: `${site.url}${p}`, lastModified: new Date(),
  }));
}
