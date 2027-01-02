import type { MetadataRoute } from "next";
import { lina } from "./data/lina";
import { sections, ids, workUrl } from "./data/archive";

export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string) => new URL(path, lina.officialWebsite).href;
  return [["/", "/en"], ["/imersao", "/en/immersion"], ["/loja", "/en/shop"], ["/agenda/rextrix","/en/events/rextrix"],
    ...sections.map(([pt,en]) => [pt,en]),
    ...ids.map(id => [workUrl(id,false),workUrl(id,true)])
  ].flatMap(([pt,en]) => [pt,en].map(path => ({
    url: absolute(path),
    alternates: { languages: { "pt-BR": absolute(pt), en: absolute(en) } },
  })));
}
