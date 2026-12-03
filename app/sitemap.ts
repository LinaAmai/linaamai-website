import type { MetadataRoute } from "next";
import { lina } from "./data/lina";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/imersao", "/en", "/en/immersion"].map((path) => ({
    url: new URL(path, lina.officialWebsite).href,
  }));
}
