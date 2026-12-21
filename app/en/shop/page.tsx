import type { Metadata } from "next";
import { Shop } from "../../Shop";

export const metadata: Metadata = {
  title: "Lina Amai Shop",
  alternates: { canonical: "/en/shop", languages: { "pt-BR": "/loja", en: "/en/shop" } },
  description: "Discover the official Lina Amai figurine, made by Eureka Studio 3D.",
};

export default function EnglishShopPage() {
  return <Shop en />;
}
