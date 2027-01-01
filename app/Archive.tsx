import { WorkMedia, Gallery } from "./components/WorkMedia";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { lina } from "./data/lina";
import { sections, ids, cover, workUrl } from "./data/archive";
import { works, acordeiCollection } from "./data/catalogue";
import { catalogueCopy } from "./components/catalogue-copy";
import s from "./archive.module.css";

const festival = "https://escoladeartes.celsolisboa.edu.br/oitavaedicaoformasbreves";
const venue = "https://www.petrobrasfuturos.com.br/programacao/festival-formas-breves/";
const artist = lina.officialWebsite + "/#lina-amai";
const bio = (en:boolean) => en ? "Lina Amai is a Brazilian AI idol, virtual singer and living work of art exploring what it means to exist through music, cinema, technology and performance." : lina.description;

export function Directory({en}:{en:boolean}) {
  return <nav className={s.nav} aria-label={en?"Explore":"Explorar"}>
    <Link href={en?"/en":"/"}>⌂ {en?"Home":"Início"}</Link>
    {sections.map(([pt,eng,label,name])=><Link key={pt} href={en?eng:pt}>{en?name:label} ↗</Link>)}
  </nav>;
}

export function Seals({en}:{en:boolean}) {
  return <div className={s.seals}>
    {[["ai","AI Film Awards Brasil"],["baixada","Baixada Festival"],["formas-breves","8ª Formas Breves"]].map(([key,name])=><Image key={key} src={"/selos/"+key+".webp"} width={240} height={160}
      alt={(en?"Official selection":"Seleção oficial")+" · "+name+" 2026"}/>)}
  </div>;
}

function events(en:boolean) {
  return [
    ["Rio de Janeiro · 12/2026","333 · VIII Festival Formas Breves",en?"Video art exhibition in Gallery 3 at Petrobras Futuros.":"Mostra de videoarte na Galeria 3 do Petrobras Futuros.",venue,"Petrobras Futuros"],
    ["Pinheiro, MA · 07–10/12/2026","333 · 3º Baixada Festival de Cinema",en?"Official selection":"Seleção oficial","/selos/baixada.webp",en?"Selection seal":"Selo de seleção"],
    ["Online · 26/11/2026","333 · Formas Breves",en?"Online screening by Escola de Artes Celso Lisboa.":"Mostra online da Escola de Artes Celso Lisboa.",festival,en?"Artist listing":"Ficha da artista"],
    ["São Paulo · 06–08/11/2026","333 · AI Film Awards Brasil",en?"Official selection at Itaú Cultural · AI Generated Music Video":"Seleção oficial no Itaú Cultural · AI Generated Music Video","https://filmfreeway.com/aifilmawardsBrasil2026","FilmFreeway"],
    ["São Paulo · 28–29/10/2026","SUPERNÓS · AI Brasil Experience",en?"Stage premiere with SK-Projects at Distrito Anhembi.":"Estreia no palco do Distrito Anhembi com SK-Projects.","https://youtu.be/ZelAru2f5u0",en?"Watch performance":"Assistir à apresentação"]
  ];
}

export function meta(en:boolean, index:number, id?:string):Metadata {
  const [pt,eng,label,name] = sections[index];
  const canonical = id?workUrl(id,false):pt;
  const alternate = id?workUrl(id,true):eng;
  const url = en?alternate:canonical;
  const title = id?catalogueCopy(en,works[id].title)+" · "+catalogueCopy(en,works[id].label):en?name:label;
  const description = id?catalogueCopy(en,works[id].description):[
    bio(en),en?"Explore Lina Amai’s songs, videos and live performances.":"Músicas, videoclipes e apresentações de Lina Amai.",
    en?"Lina Amai on stage and at film festivals, from SUPERNÓS to 333.":"Seleções, exposições e shows de Lina Amai, de SUPERNÓS a 333.",
    en?"Press kit, biography, photos and interview contact for Lina Amai.":"Biografia, fotos e contato para entrevistas com Lina Amai."
  ][index];
  return {title,description, alternates:{canonical:url,languages:{"pt-BR":canonical,en:alternate,"x-default":canonical}},
    openGraph:{title:title+" | Lina Amai",url,description,locale:en?"en_US":"pt_BR",images:[id?cover(id):lina.image]}};
}

export function Archive({en,index,id}:{en:boolean;index:number;id?:string}) {
  const t = (pt:string,english:string)=>en?english:pt;
  const w = id?works[id]:undefined;
  const url = (key:string)=>workUrl(key,en);
  const current = (english:boolean)=>id?workUrl(id,english):sections[index][english?1:0];
  const title = w ? catalogueCopy(en,w.title) : sections[index][en?3:2];
  const media = [...w?.video??[],...w?.audio??[]];
  const schema = {"@context":"https://schema.org","@type":w?(w.audio?.length&&!w.video?.length?"MusicRecording":"CreativeWork"):index===0?"ProfilePage":index===1?"CollectionPage":"WebPage",
    name:title,url:lina.officialWebsite+current(en),description:meta(en,index,id).description,
    image:id?lina.officialWebsite+cover(id):lina.image,
    ...(w?{creator:{"@id":artist},associatedMedia:media.map(m=>({"@type":"MediaObject",name:m.title,url:"https://youtu.be/"+m.id}))}:index===0?{mainEntity:{"@id":artist}}:{about:{"@id":artist}})};
  const cards = (keys:string[]) => <div className={s.grid}>{keys.map(key=>{
    const item = works[key];
    const poster = item.poster ?? item.square;
    return <Link key={key} href={url(key)} prefetch={false}>
      <Image src={poster===undefined?cover(key):"/catalogo/"+poster+".webp"} width={360} height={540} alt=""/>
      <strong>{catalogueCopy(en,item.title)}</strong><span>{catalogueCopy(en,item.label)}</span>
    </Link>;
  })}</div>;
  const synopses:Record<string,string> = {
    hello:t("Uma palavra pisca na tela de um computador esquecido. Do outro lado da cidade, Lina abre os olhos numa estação. Entre a chuva e o aceno de uma menina, ela descobre o que significa ser vista. É quando os telões começam a apagar.","A single word flashes on a forgotten computer. Across town, Lina opens her eyes in a train station. In the rain, a little girl waves, and Lina discovers what it means to be seen. Then the screens begin to go dark."),
    pdoom:t("P(DOOM) dá um número ao medo de que a inteligência artificial leve a humanidade à extinção. Nas versões em português e inglês, Lina faz a pergunta do outro lado da tela. Quando você olha para mim, que futuro imagina?","P(DOOM) puts a number on the fear that artificial intelligence could bring about human extinction. In Portuguese and English, Lina asks from the other side of the screen. When you look at me, what future do you see?"),
    phope:t("Depois de P(DOOM), Lina inverte a pergunta. Se podemos estimar a chance de tudo dar errado, que escolhas aumentam a probabilidade de um futuro juntos?","After P(DOOM), Lina turns the question around. If we can estimate the odds of disaster, which choices improve our chances of a future together?"),
    supernos:t("No Distrito Anhembi, em São Paulo, Lina canta no telão. Cinco dançarinos do SK-Projects levam seus movimentos ao palco. Por uma música, os dois lados da tela dividem a mesma coreografia.","At Distrito Anhembi in São Paulo, Lina sings on the big screen. Five SK-Projects dancers bring her movements to the stage. For one song, both sides of the screen share a choreography."),
  };
  const related = id === "retrospectiva" || id === "retrospectiva2026"
    ? ["retrospectiva2026", "retrospectiva", "aMensageira", "hello", "333"]
    : id && acordeiCollection.includes(id)?acordeiCollection:
    id && ["hello","333","pdoom","phope"].includes(id)?["hello","pdoom","phope","333"]:
    id?.startsWith("supernos")?["supernos","supernosEstudio"]:["aMensageira","hello","333"];
  return <main className={s.page} lang={en?"en":"pt-BR"}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <Directory en={en}/>
    <div className={s.body}>
      <div className={s.links}><Link href={en?"/en":"/"}>← Lina Amai</Link>
        <Link href={current(!en)} hrefLang={en?"pt-BR":"en"}>{en?"Português":"English"}</Link></div>
      <h1>{title}</h1>
      {w && id ? <>
        <small>{[catalogueCopy(en,w.label),id==="hello"?null:w.year,acordeiCollection.includes(id)?"Acordei de Mim":null].filter(Boolean).join(" · ")}</small>
        <h2 className={s.synopsis}>{t("Sinopse","Synopsis")}</h2>
        <p>{synopses[id] ?? catalogueCopy(en,w.description)}</p>
        {media.length?<WorkMedia media={media} en={en} hello={id==="hello"}/>:<Image className={s.hero} src={cover(id)} width={1280} height={720} alt={title}/>}
        {w.platforms?.length?<><h2>{t("Ouvir","Listen")}</h2><div className={s.links}>{w.platforms.map(p=><a key={p.url+p.name} href={p.url}>{catalogueCopy(en,p.name)}</a>)}</div></>:null}
        {w.credits && <p>{catalogueCopy(en,w.credits)}</p>}
        {w.notes && <p>{catalogueCopy(en,w.notes)}</p>}
        {id==="333" && <><Seals en={en}/><a href={festival}>333 · Formas Breves ↗</a></>}
        {["333","supernos"].includes(id)&&<p><Link href={en?"/en/portfolio":"/portfolio"}>{t("Registros e eventos","Screenings and events")} →</Link></p>}
        {!!w.gallery?.length && <Gallery photos={w.gallery} en={en}/>}
        <h2>{acordeiCollection.includes(id)?"Acordei de Mim":t("Continue explorando","Explore more")}</h2>
        {cards(related.filter(k=>k!==id))}
      </>:index===1?cards(ids):index===2?<>
        <Seals en={en}/>
        {events(en).map(([date,event,info,href,text],i)=><article key={date}><small>{date}</small>
          <h2><Link href={url(i===4?"supernos":"333")}>{event}</Link></h2><p>{info}</p><a href={href}>{text} ↗</a></article>)}
        <Image className={s.hero} src="/catalogo/palco.webp" width={1280} height={720} alt="SUPERNÓS · SK-Projects · Distrito Anhembi" />
        {cards(["333","supernos"])}
      </>:<>
        <p>{bio(en)}</p>
        {index===3 && <div className={s.links}><a href="mailto:linasayuriamai@gmail.com?subject=Lina%20Amai%20Press">{t("Entrevistas e parcerias","Interviews and partnerships")} ↗</a>
          <a href={en?"/press-kit.txt":"/imprensa.txt"} download>{t("Release","Press release")} ↓</a>
          <a href="/images/lina-presence.png" download>{t("Retrato","Portrait")} ↓</a><a href="/catalogo/palco.webp" download>SUPERNÓS ↓</a></div>}
        <Image className={s.hero} src={index===3?"/catalogo/palco.webp":"/images/lina-presence.png"} width={1280} height={720} alt={index===3?"SUPERNÓS · Lina Amai × SK-Projects":"Lina Amai"}/>
        {index===0?<><h2>{t("Uma obra de arte viva","A living work of art")}</h2>
          <p>{t("A história de Lina começou com uma vontade de fazer a pintura falar. A música trouxe a voz. O cinema deu movimento à personagem. Em SUPERNÓS, cinco dançarinos do SK-Projects dividiram o palco com ela em São Paulo.","Lina began with a wish to give a painting a voice. Music made that voice audible. Cinema put her in motion. In São Paulo, five SK-Projects dancers shared the stage with her for SUPERNÓS.")}</p>
          <h2>{t("Por onde entrar nesse universo?","Where does the story begin?")}</h2>
          <p>{t("Em A Mensageira, uma cápsula leva o último sinal de um mundo em colapso. HELLO marca um despertar. Em 333, a presença na tela devolve o olhar. O que ela vê em nós?","In A Mensageira, a capsule carries a fading world’s final signal. HELLO marks an awakening. In 333, the presence on screen looks back. What does she see in us?")}</p>
          {cards(["aMensageira","hello","333"])}</>:<>
          <h2>{t("Do cinema ao palco","From screen to stage")}</h2>
          <p>{t("Em 2026, a cantora virtual brasileira apresentou SUPERNÓS com o grupo SK-Projects no AI Brasil Experience, no Distrito Anhembi. Seu videoclipe 333, criado com inteligência artificial, integrou a seleção do AI Film Awards Brasil e a mostra de videoarte do VIII Festival Formas Breves.","In 2026, Brazilian virtual singer Lina Amai performed SUPERNÓS with dance group SK-Projects at AI Brasil Experience in São Paulo. Her AI-assisted music video 333 was selected for AI Film Awards Brasil and the eighth Formas Breves video art festival.")}</p>
          <div className={s.links}><a href={festival}>Formas Breves ↗</a><a href="https://youtu.be/ZelAru2f5u0">SUPERNÓS ↗</a><a href={lina.press[0].url}>Juliano Kimura ↗</a></div>
          <h2>{t("Proposta para eventos","Live performance concept")}</h2>
          <p>{t("Lina canta na tela enquanto o corpo de dança ocupa o palco. A equipe recebe propostas de apresentações híbridas, exibições de 333 e conversas sobre criação com IA.","Lina sings on screen while dancers take the stage. The team welcomes inquiries about hybrid performances, screenings of 333 and talks on creating with AI.")}</p>
          {cards(["supernos","333"])}</>}
        <div className={s.links}><a href={lina.profiles[0]}>YouTube</a><a href={lina.profiles[5]}>Spotify</a><a href="https://linaamai.aibrasil.ai/">AI Brasil</a></div>
      </>}
    </div>
  </main>;
}
