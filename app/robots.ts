import type { MetadataRoute } from "next";
import { lina } from "./data/lina";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", lina.officialWebsite).href,
  };
}
