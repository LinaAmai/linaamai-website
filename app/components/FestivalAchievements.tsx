import { VoteLabel } from "./Voting";
import Image from "next/image";
import { workUrl } from "../data/archive";
import Link from "next/link";
import s from "../archive.module.css";

const turquoiseUrl = "https://turquoiseaiff.com/";
const formasBrevesUrl = "https://escoladeartes.celsolisboa.edu.br/oitavaedicaoformasbreves";
export const rextFilms = [
  { id: "333", title: "333", url: "https://svaiff.rextrix.ai/film?filmId=5182" },
  { id: "hello", title: "HELLO", url: "https://svaiff.rextrix.ai/film?filmId=5183" },
  { id: "vicio", title: "Vício em Mim", url: "https://svaiff.rextrix.ai/film?filmId=5215" },
];

type SealKind = "turquoise" | "rext" | "creator";

// Informational laurels styled for this website, not organizer-issued award artwork.
export function FestivalSeal({en, kind}:{en:boolean;kind:SealKind}) {
  const copy = {
    turquoise: {
      status: en ? "Official selection" : "Seleção oficial",
      name: "Turquoise International AI Film Festival",
      year: "2027",
    },
    rext: {
      status: en ? "Selected for online catalogue" : "Seleção para catálogo online",
      name: "SVAIFF × RexTrix",
      year: "2026",
    },
    creator: {
      status: en ? "Recognition" : "Reconhecimento",
      name: "RexTrix Star Creator",
      year: "2026",
    },
  }[kind];

  return <Image className={s.festivalSeal} src={"/selos/"+kind+".webp"} width={360} height={240}
    alt={copy.status+" · "+copy.name+" · "+copy.year}/>;

}

export function Seals({en,workId}:{en:boolean;workId?:string}) {
  const has333 = !workId || workId === "333";
  const hasRext = !workId || rextFilms.some(film=>film.id===workId);
  if (!has333 && !hasRext) return null;
  return <div className={s.seals}>
    {has333 && <>
      <FestivalSeal en={en} kind="turquoise"/>
      {([["ai","AI Film Awards Brasil"],["baixada","Baixada Festival"],["formas-breves","8ª Formas Breves"]]).map(([key,name])=><Image key={key} src={"/selos/"+key+".webp"} width={240} height={160} alt={(en?"Official selection":"Seleção oficial")+" · "+name+" 2026"}/>)}
    </>}
    {hasRext && <FestivalSeal en={en} kind="rext"/>}
    {!workId && <FestivalSeal en={en} kind="creator"/>}
  </div>;
}

export function WorkFestivalHighlights({en, id}:{en:boolean;id:string}) {
  const rextFilm = rextFilms.find(film=>film.id===id);
  if (!rextFilm) return null;
  return <section aria-label={en?"Selections and screenings":"Seleções e exibições"}>
    <h3>{en?"Selections and screenings":"Seleções e exibições"}</h3>
    <Seals en={en} workId={id}/>
    <div className={s.festivalLinks}>
      {id==="333" && <>
        <a href={turquoiseUrl}>Turquoise AI Film Festival ↗</a>
        <a href={formasBrevesUrl}>333 · Formas Breves ↗</a>
      </>}
      <Link href={en?"/en/events/rextrix":"/agenda/rextrix"}>RexTrix · <VoteLabel en={en}/></Link>
      <a href={rextFilm.url}>{en?"Watch in the SVAIFF × RexTrix online catalogue":"Assistir no catálogo online SVAIFF × RexTrix"} ↗</a>
    </div>
  </section>;
}

export function InternationalFestivalRecords({en,home=false,accentClassName,linkClassName}:{en:boolean;home?:boolean;accentClassName?:string;linkClassName?:string}) {
  const Heading = home ? "h3" : "h2";
  return <>
    <article id="turquoise">
      <p className={accentClassName}>{en?"Jan 15–16, 2027 · Ankara, Türkiye":"15 e 16 jan 2027 · Ancara, Turquia"}</p>
      <FestivalSeal en={en} kind="turquoise"/>
      <Heading>{home?"333 · Turquoise International AI Film Festival":<Link href={workUrl("333",en)}>333 · Turquoise International AI Film Festival</Link>}</Heading>
      <p>{en?"Official selection · International AI Music Video Competition.":"Seleção oficial · International AI Music Video Competition."}</p>
      <p>{en?"General music video programme: Jan 16, 7–9 pm (Ankara time), IF Performance Hall. The specific screening time for 333 is not yet confirmed.":"Programação geral dos videoclipes: 16 jan, 19h–21h (horário de Ancara), IF Performance Hall. A sessão específica de 333 ainda não foi confirmada."}</p>
      <a className={linkClassName} href={turquoiseUrl}>{en?"Festival website":"Site oficial do festival"} ↗</a>
    </article>
    <article>
      <p className={accentClassName}>{en?"Dec 31, 2026 · International online catalogue":"31 dez 2026 · Catálogo online internacional"}</p>
      <FestivalSeal en={en} kind="rext"/>
      <Heading>SVAIFF × RexTrix 2026</Heading>
      <p>{en?"Three selected works in the online catalogue: 333, HELLO and Vício em Mim. Eligible for the Audience Choice Awards; voting deadline Jan 6, 2027, 4:59 am (Brasília time).":"Três obras aprovadas no catálogo online: 333, HELLO e Vício em Mim. Elegíveis ao prêmio do público (Audience Choice Awards); votação até 6 jan 2027, às 4h59 (horário de Brasília)."}</p>
      <p>{en?"Lina Amai also received the RexTrix Star Creator recognition.":"Lina Amai também recebeu o reconhecimento RexTrix Star Creator."}</p>
      <Link className={linkClassName} href={en?"/en/events/rextrix":"/agenda/rextrix"}><VoteLabel en={en}/> →</Link>
      <div className={s.festivalLinks}>{rextFilms.map(film=><a key={film.id} className={linkClassName} href={film.url}>{film.title} ↗</a>)}</div>
    </article>
  </>;
}
