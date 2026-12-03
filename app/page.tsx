import type { Metadata } from "next";
import CatalogueHome from "./CatalogueHome";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { "pt-BR": "/", en: "/en", "x-default": "/" } },
};

export default function Home() {
  return <CatalogueHome />;
}
