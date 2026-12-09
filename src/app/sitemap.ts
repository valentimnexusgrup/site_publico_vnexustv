import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/termos", "/privacidade"].map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: p ? "yearly" : "daily", priority: p ? 0.3 : 1 }));
}
