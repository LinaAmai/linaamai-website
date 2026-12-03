import type { Metadata } from "next";
import CatalogueHome from "../CatalogueHome";

const description = "The official site of Lina Amai, a Brazilian AI idol and virtual singer. Browse music, videos, performances and upcoming releases.";

export const metadata: Metadata = {
  title: { absolute: "Lina Amai | Brazilian AI idol and virtual singer" },
  description,
  openGraph: { title: "Lina Amai | Brazilian AI idol and virtual singer", locale: "en", description, images: ["/images/lina-presence.png"] },
  alternates: { canonical: "/en", languages: { "pt-BR": "/", en: "/en", "x-default": "/" } },
};

export default function EnglishHome() {
  return <CatalogueHome en />;
}
