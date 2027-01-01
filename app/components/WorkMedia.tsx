"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Media } from "../data/catalogue";
import { catalogueCopy } from "./catalogue-copy";
import { Premiere, usePremiere, dateLabel } from "./Premiere";
import s from "../archive.module.css";

export function WorkMedia({media,en,hello}:{media:Media[];en:boolean;hello:boolean}) {
  const [index,choose] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  const upcoming = usePremiere();
  const current = media[index];
  const t = (text:string)=>catalogueCopy(en,text);
  return <>
    {hello && <div className={s.release}>
      {upcoming && <strong>{dateLabel(en)}</strong>}
      <Premiere en={en} className={s.cta}/>
    </div>}
    <iframe className={current.vertical ? s.vertical : undefined} ref={frame} title={t(current.title)} src={"https://www.youtube-nocookie.com/embed/"+current.id} allowFullScreen loading="lazy"/>
    {media.length>1 && <>
      <h2>{media.some(m => m.group === "Extras") ? (en ? "Versions and extras" : "Versões e extras") : (en ? "Choose a version" : "Escolha uma versão")}</h2>
      <div className={s.choices}>{media.map((m,i)=>
        <button type="button" key={m.id} aria-pressed={i===index} onClick={()=>{
          choose(i);
          frame.current?.scrollIntoView({block:"nearest"});
        }}>
          <Image unoptimized src={"https://i.ytimg.com/vi/"+m.id+"/mqdefault.jpg"} width={320} height={180} alt=""/>
          <span>{i===index?"● ":"▶ "}{t(m.title)}</span>
        </button>
      )}</div>
    </>}
    <a className={s.external} href={"https://youtu.be/"+current.id}>{t("Abrir no YouTube")} ↗</a>
  </>;
}

export function Gallery({photos,en}:{photos:[string,string][];en:boolean}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index,select] = useState(0);
  const [key,label] = photos[index];
  return <>
    <h2>{en?"Photo gallery":"Galeria de fotos"}</h2>
    <div className={s.choices}>{photos.map(([name,alt],i)=>
      <button type="button" key={name} onClick={()=>{select(i);ref.current?.showModal()}}>
        <Image src={"/catalogo/"+name+".webp"} width={320} height={180} alt={catalogueCopy(en,alt)}/>
      </button>
    )}</div>
    <dialog className={s.lightbox} ref={ref}>
      <form method="dialog"><button>{en?"Close":"Fechar"} ×</button></form>
      <Image src={"/catalogo/"+key+".webp"} width={1440} height={810} alt={catalogueCopy(en,label)}/>
      <p>{catalogueCopy(en,label)}</p>
    </dialog>
  </>;
}
