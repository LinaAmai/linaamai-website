import { works } from "./catalogue";

export const sections = [
  ["/quem-e-lina-amai", "/en/about", "Quem é Lina Amai?", "Who is Lina Amai?"],
  ["/obras", "/en/works", "Obras", "Works"],
  ["/portfolio", "/en/portfolio", "Portfólio e agenda", "Portfolio & events"],
  ["/imprensa", "/en/press", "Imprensa", "Press kit"],
] as const;

export const ids = Object.keys(works).filter(id => id !== "bonequinha" && id !== "hello2025");
export function slug(id: string) {
  if (id === "supernosEstudio") return "supernos-estudio";
  if (id === "pdoom" || id === "phope") return id;
  return works[id].title.normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
export function workUrl(id: string, en: boolean) {
  return (en ? "/en/works/" : "/obras/") + slug(id === "hello2025" ? "hello" : id);
}
export function cover(id: string) {
  const w = works[id];
  const key = w.banner ?? w.square ?? w.poster;
  return key === undefined ? "/images/lina-presence.png" : "/catalogo/"+key+".webp";
}
