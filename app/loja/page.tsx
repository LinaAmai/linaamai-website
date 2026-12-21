import type { Metadata } from "next";
import { Shop } from "../Shop";

export const metadata: Metadata = {
  title: "Loja da Lina Amai",
  alternates: { canonical: "/loja", languages: { "pt-BR": "/loja", en: "/en/shop" } },
  description: "Conheça a bonequinha oficial da Lina Amai, produzida pela Eureka Studio 3D.",
};

export default function ShopPage() {
  return <Shop />;
}
