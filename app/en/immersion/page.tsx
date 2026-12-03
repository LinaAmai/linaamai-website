import type { Metadata } from "next";
import Immersion from "../../Immersion";

export const metadata: Metadata = {
  title: "Immersion",
  alternates: { canonical: "/en/immersion", languages: { "pt-BR": "/imersao", en: "/en/immersion" } },
};

export default function EnglishImmersion() {
  return <Immersion en />;
}
