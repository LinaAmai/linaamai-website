"use client";

import Link from "next/link";
import Image from "next/image";
import { FestivalSeal, rextFilms } from "./FestivalAchievements";
import { useVoting } from "./Voting";
import { works } from "../data/catalogue";
import s from "./rex.module.css";

export default function RexGuide({en}:{en:boolean}) {
  const open = useVoting();
  const t = (pt:string, english:string) => en ? english : pt;
  return <main lang={en?"en":"pt-BR"} className={s.guide}>
    <nav>
      <Link href={en?"/en#agenda":"/#agenda"}>← {t("Agenda","Events")}</Link>
      <Link href={en?"/agenda/rextrix":"/en/events/rextrix"}>{en?"Português":"English"}</Link>
    </nav>
    <header>
      <small>SVAIFF × RexTrix 2026</small>
      <h1>{open?t("Como votar na Lina","How to vote for Lina"):t("Lina no catálogo","Lina in the catalogue")}</h1>
      <p>{t("333, HELLO e Vício em Mim fazem parte do catálogo online do Silicon Valley AI Film Festival.","333, HELLO and Vício em Mim are part of the Silicon Valley AI Film Festival online catalogue.")}</p>
    </header>
    {open ? <>
      <h2>RexTrix Audience Choice Awards</h2>
      <p><strong>{t("Até 6 de janeiro de 2027, às 4h59 de Brasília.","Until January 6, 2027, at 4:59 am Brasília time (UTC−3).")}</strong></p>
      <ol>
        <li>{t("Escolha um clipe abaixo. A página da obra vai abrir na RexTrix.","Choose a video below to open its page on RexTrix.")}</li>
        <li>{t("Entre na sua conta. Se for sua primeira vez, escolha a opção de cadastro e siga as instruções da RexTrix. Conclua a verificação se ela for solicitada.","Sign in or select the registration option and follow the steps on RexTrix. Complete verification if prompted.")}</li>
        <li>{t("Na página do clipe, use a opção de voto e confira se a plataforma registrou seu voto. Se o cadastro levar você para a página inicial, abra o clipe novamente por aqui.","On the film page, select the voting option and check that your vote was recorded. If registration takes you to the homepage, reopen the video here.")}</li>
      </ol>
      <aside>{t("Cada conta pode dar até 5 votos por dia no total, com no máximo 2 por obra. A RexTrix conta os dias pelo horário do Pacífico.","Each account gets up to 5 votes per day in total, with a maximum of 2 per film. Voting days follow Pacific Time.")}</aside>
    </> : <p>{t("A votação do público terminou. Obrigada por acompanharem meus clipes até aqui. ❤️","Audience voting has ended. Thank you for being part of this journey. ❤️")}</p>}
    <div className={s.films}>{rextFilms.map(film=>
      <a key={film.id} href={film.url} target="_blank" rel="noopener noreferrer">
        <Image src={"/catalogo/"+works[film.id].poster+".webp"} width={320} height={480} alt=""/>
        <strong>{film.title}</strong>
        <span>{open?t("Votar","Vote"):t("Ver clipe","Watch")} ↗</span>
      </a>)}</div>
    <footer>
      <FestivalSeal en={en} kind="rext"/><FestivalSeal en={en} kind="creator"/>
      <p>{t("Além da seleção dos clipes, Lina Amai recebeu o reconhecimento RexTrix Star Creator em 2026.","In addition to the films’ selection, Lina Amai was named a RexTrix Star Creator in 2026.")}</p>
    </footer>
  </main>;
}
