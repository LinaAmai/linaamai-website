import Image from "next/image";
import { workUrl } from "../data/archive";
import Link from "next/link";
import s from "../archive.module.css";

const turquoiseUrl = "https://turquoiseaiff.com/";
const formasBrevesUrl = "https://escoladeartes.celsolisboa.edu.br/oitavaedicaoformasbreves";
const rextFilms = [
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

  return <div className={s.festivalSeal} role="img" aria-label={copy.status+" · "+copy.name+" · "+copy.year}>
    <svg aria-hidden="true" viewBox="0 0 160 100" preserveAspectRatio="none" focusable="false">
      <g fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <g>
          <path d="M30 89C6 75 5 34 26 11" fill="none" strokeWidth="1.7"/>
          {[[12,70],[9,57],[10,44],[13,32],[18,22],[23,14]].map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx="3" ry="7" transform={`rotate(${i<2?-38:i<4?-18:8} ${x} ${y})`}/>)}
          <ellipse cx="22" cy="76" rx="3" ry="7" transform="rotate(45 22 76)"/>
          <ellipse cx="18" cy="62" rx="3" ry="7" transform="rotate(32 18 62)"/>
          <ellipse cx="19" cy="47" rx="3" ry="7" transform="rotate(24 19 47)"/>
          <ellipse cx="23" cy="34" rx="3" ry="7" transform="rotate(28 23 34)"/>
        </g>
        <g transform="translate(160 0) scale(-1 1)">
          <path d="M30 89C6 75 5 34 26 11" fill="none" strokeWidth="1.7"/>
          {[[12,70],[9,57],[10,44],[13,32],[18,22],[23,14]].map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx="3" ry="7" transform={`rotate(${i<2?-38:i<4?-18:8} ${x} ${y})`}/>)}
          <ellipse cx="22" cy="76" rx="3" ry="7" transform="rotate(45 22 76)"/>
          <ellipse cx="18" cy="62" rx="3" ry="7" transform="rotate(32 18 62)"/>
          <ellipse cx="19" cy="47" rx="3" ry="7" transform="rotate(24 19 47)"/>
          <ellipse cx="23" cy="34" rx="3" ry="7" transform="rotate(28 23 34)"/>
        </g>
      </g>
    </svg>
    <span>{copy.status}</span><strong>{copy.name}</strong><span>{copy.year}</span>
  </div>;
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
      <a href={rextFilm.url}>{en?"Watch in the SVAIFF × RexTrix online catalogue":"Assistir no catálogo online SVAIFF × RexTrix"} ↗</a>
    </div>
  </section>;
}

export function InternationalFestivalRecords({en,home=false,accentClassName,linkClassName}:{en:boolean;home?:boolean;accentClassName?:string;linkClassName?:string}) {
  const Heading = home ? "h3" : "h2";
  return <>
    <article>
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
      <div className={s.festivalLinks}>{rextFilms.map(film=><a key={film.id} className={linkClassName} href={film.url}>{film.title} ↗</a>)}</div>
    </article>
  </>;
}
