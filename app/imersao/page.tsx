import type { Metadata } from "next";
import Immersion from "../Immersion";

export const metadata: Metadata = {
  title: "Imersão",
  alternates: { canonical: "/imersao", languages: { "pt-BR": "/imersao", en: "/en/immersion" } },
};

export default function Page() { return <Immersion />; }
