"use client";

import { useVoting } from "./Voting";
import { Premiere, dateLabel, usePremiere } from "./Premiere";
import { workUrl } from "../data/archive";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { acordeiCollection, highlights, shelves, watchCategories, works } from "../data/catalogue";
import { catalogueCopy } from "./catalogue-copy";
import { WorkFestivalHighlights } from "./FestivalAchievements";
import styles from "../catalogue.module.css";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

type Mode = keyof typeof shelves;

const rows: { mode: Mode; id: string; title: string }[] = [
  { mode: "watch", id: "assistir", title: "Assistir" },
  { mode: "soon", id: "em-breve", title: "Em breve" },
  { mode: "listen", id: "ouvir", title: "Ouvir" },
  { mode: "extras", id: "trajetoria", title: "Da trajetória" },
];

function artwork(source: string | number) {
  return `/catalogo/${source}.webp`;
}

type Draft = { square?: string; description?: string; descriptionEn?: string };

const draftKey = "lina-catalogue-drafts";
const draftEvent = "lina-drafts-updated";

function subscribeDrafts(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(draftEvent, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(draftEvent, update);
  };
}

function readDrafts() {
  try {
    return localStorage.getItem(draftKey);
  } catch {
    return null;
  }
}

export default function Catalogue({ en = false }: { en?: boolean }) {
  const t = (text: string) => catalogueCopy(en, text);
  const upcoming = usePremiere();
  const preview = process.env.NEXT_PUBLIC_CATALOGUE_PREVIEW === "1";
  const rawDrafts = useSyncExternalStore(subscribeDrafts, () => preview ? readDrafts() : null, () => null);
  const drafts = useMemo<Record<string, Draft>>(() => {
    try {
      return rawDrafts ? JSON.parse(rawDrafts) ?? {} : {};
    } catch {
      return {};
    }
  }, [rawDrafts]);
  const [draftMessage, setDraftMessage] = useState("");
  const [photo, setPhoto] = useState<[string, string]>();
  const lightbox = useRef<HTMLDialogElement>(null);
  const [highlight, setHighlight] = useState(highlights[0]);
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const [manualPause, setPaused] = useState<boolean>();
  const paused = manualPause ?? reduced;
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = strip.current;
    const active = row?.querySelector('[aria-pressed="true"]');
    if (!row || !active) return;
    const bounds = row.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.left < bounds.left || item.right > bounds.right) {
      row.scrollLeft += item.left - bounds.left - (bounds.width - item.width) / 2;
    }
  }, [highlight]);
  const [watchCategory, setWatchCategory] = useState("");
  const [watchYear, setWatchYear] = useState("");
  const [listenCategory, setListenCategory] = useState("");
  const [selection, setSelection] = useState<{ id: string; mode: Mode }>();
  const [mediaIndex, setMediaIndex] = useState<number>();
  const dialog = useRef<HTMLDialogElement>(null);
  const backdropPress = useRef(false);
  const trigger = useRef<HTMLElement | null>(null);
  const voting = useVoting();
  const festivals: Record<string, {title:string; label:string; description:string; href:string; action:string; banner:string}> = {
    rex: {
      title: "RexTrix", banner: "rex-wide",
      label: "SVAIFF × RexTrix 2026 · Audience Choice",
      description: voting
        ? (en ? "333, HELLO and Vício em Mim are in the international catalogue. Will you vote for your favourite?" : "333, HELLO e Vício em Mim estão no catálogo internacional. Qual deles ganha seu voto?")
        : (en ? "Discover the three music videos selected for the online catalogue." : "Conheça os três clipes selecionados para o catálogo online."),
      href: en ? "/en/events/rextrix" : "/agenda/rextrix",
      action: voting ? (en ? "How to vote" : "Como votar") : (en ? "View catalogue" : "Ver catálogo"),
    },
    turquoise: {
      title: "Turquoise", banner: "tur-wide",
      label: en ? "Turquoise AIFF · Türkiye" : "Turquoise AIFF · Turquia",
      description: en ? "333 is an official selection in the international AI music video competition in Ankara. January 15–16, 2027." : "333 integra a seleção oficial da competição internacional de videoclipes com IA em Ancara, nos dias 15 e 16 de janeiro de 2027.",
      href: "#turquoise", action: en ? "Festival details" : "Ver na agenda",
    },
  };
  const featured = festivals[highlight] ?? works[highlight];
  const heroArt: Record<string, string> = { hello: "hello-wide", "333": "333-wide", bonequinha: "mini-wide" };

  const work = selection && works[selection.id];
  const media = selection?.mode === "listen" && selection.id !== "hello"
    ? [...(work?.audio ?? []), ...(work?.video ?? [])]
    : [...(work?.video ?? []), ...(work?.audio ?? [])];
  const mediaArtwork = work?.banner ?? work?.square ?? work?.poster;
  const groups = [...new Set(media.map((item) => item.group))];
  const playing = mediaIndex === undefined ? undefined : media[mediaIndex];

  useEffect(() => {
    if (paused || selection) return;
    const timer = window.setTimeout(() => {
      setHighlight(highlights[(highlights.indexOf(highlight) + 1) % highlights.length]);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [highlight, paused, selection]);

  function updateDraft(change: Partial<Draft>) {
    if (!selection) return;
    try {
      const current: Record<string, Draft> = JSON.parse(localStorage.getItem(draftKey) ?? "{}");
      const next = { ...current, [selection.id]: { ...current[selection.id], ...change } };
      localStorage.setItem(draftKey, JSON.stringify(next));
      window.dispatchEvent(new Event(draftEvent));
      setDraftMessage(en ? "Draft saved on this browser." : "Rascunho salvo neste navegador.");
    } catch {
      setDraftMessage(en ? "Storage is full. Try a smaller image." : "Armazenamento cheio. Tente uma imagem menor.");
    }
  }

  function downloadDrafts() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(drafts, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "lina-catalogo-rascunhos.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  useEffect(() => {
    if (photo && !lightbox.current?.open) lightbox.current?.showModal();
  }, [photo]);

  useEffect(() => {
    if (selection && !dialog.current?.open) dialog.current?.showModal();
  }, [selection]);

  function openWork(id: string, mode: Mode, showPlayer = false) {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setDraftMessage("");
    setSelection({ id, mode });
    setMediaIndex(showPlayer || (mode === "listen" && id !== "hello") ? 0 : undefined);
  }

  function renderCards(keys: string[], mode: Mode) {
    if (!keys.length) return <p>{t("Nenhum título encontrado.")}</p>;
    return (
      <div className={styles.cards}>
        {keys.map((key) => {
          const item = works[key];
          const framed = mode === "listen" && ["333","pdoom"].includes(key) && !drafts[key]?.square;
          const source = framed ? item.poster : mode === "soon" && key === "hello" ? 8 : mode === "listen" ? item.square ?? item.poster : item.poster;
          const cover = (mode === "listen" ? drafts[key]?.square : undefined)
            ?? (source === undefined ? undefined : artwork(source));
          return (
            <button className={styles.card} key={key} onClick={() => openWork(key, mode)}>
              <span data-framed={framed || undefined} style={framed ? {backgroundImage: "url("+cover+")"} : undefined} className={mode === "listen" ? styles.square : mode === "extras" || mode === "soon" || item.portraitPoster || typeof item.poster === "number" ? styles.poster : styles.landscape}>
                {cover
                  ? <Image src={cover} unoptimized={cover.startsWith("data:")} alt="" fill sizes="(max-width: 640px) 44vw, 240px" />
                  : <span className={styles.pendingArtwork} aria-hidden="true">{item.title}</span>}
              </span>
              <span className={styles.cardCopy}>
                <strong>{t(item.title)}</strong>
                <span>{key === "hello" && upcoming ? dateLabel(en) : t(item.label)}</span>
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <>
      <section className={styles.hero} aria-label={t("Destaques")}>
        {featured.banner !== undefined && <Image
          key={featured.banner}
          src={artwork(heroArt[highlight] ?? featured.banner)}
          alt=""
          fill
          sizes="100vw"
          preload={highlight === highlights[0]}
          className={styles.heroImage}
        />}
        <div className={styles.slideStack}>
          {highlights.map(id => {
            const campaign = festivals[id];
            if (campaign) return (
              <div key={id} className={styles.heroCopy} aria-hidden={id !== highlight} inert={id !== highlight}>
                <p className={styles.accent}>{campaign.label}</p>
                <h2>{campaign.title}</h2>
                <p>{campaign.description}</p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href={campaign.href}>{campaign.action}</Link>
                  {id === "turquoise" && <Link className={styles.button} href={workUrl("333",en)}>{en?"Watch 333":"Assistir 333"}</Link>}
                </div>
              </div>
            );
            const slide = works[id];
            const isShopHighlight = id === "bonequinha";
            return (
              <div key={id} className={styles.heroCopy} aria-hidden={id !== highlight} inert={id !== highlight}>
                <p className={styles.accent}>{isShopHighlight ? "Lina Amai · " : ""}{id === "retrospectiva2026" ? t(slide.title) : id === "hello" && upcoming ? dateLabel(en) : t(slide.label)}</p>
                <h2>{isShopHighlight ? "Mini Lina" : id === "retrospectiva2026" ? "2026" : slide.title}</h2>
                <p>{isShopHighlight ? t("Sempre morei na sua tela. Agora posso morar no seu mundo?") : drafts[id]?.[en ? "descriptionEn" : "description"] || t(slide.description)}
                {isShopHighlight && <small>{en ? "Illustration • Figurine in production" : "Imagem ilustrativa • Peça em produção"}</small>}</p>
                <div className={styles.actions}>
                  {id === "hello" ? <Premiere en={en} className={styles.primary}/> : slide.video && (
                    <button className={styles.primary} onClick={() => openWork(id, "watch", true)}>{t("Assistir")}</button>
                  )}
                  {slide.audio && id !== "hello" && (
                    <button className={styles.primary} onClick={() => openWork(id, "listen", true)}>{t("Ouvir")}</button>
                  )}
                  {isShopHighlight
                    ? <Link className={styles.primary} href={en ? "/en/shop" : "/loja"}>{t("Conhecer a bonequinha")}</Link>
                    : <button className={styles.button} onClick={() => openWork(id, "watch")}>{t("Ver ficha")}</button>}
                </div>
              </div>
            );
          })}
        </div>
        <div className={styles.rotation}>
          <button className={styles.toggle} onClick={() => setPaused(!paused)}
            aria-label={paused ? (en ? "Resume rotation" : "Retomar rotação") : t("Pausar rotação")}>
            <span aria-hidden="true">{paused ? "▶︎" : "Ⅱ"}</span>
          </button>
          <div ref={strip} className={styles.highlights} aria-label={t("Escolher destaque")}>
            {highlights.map((id) => (
              <button key={id} aria-pressed={highlight === id} onClick={() => setHighlight(id)}>{festivals[id]?.title ?? t(id === "retrospectiva2026" ? works[id].label : works[id].title)}</button>
            ))}
          </div>
        </div>
      </section>

      {rows.map(({ mode, id, title }) => (
        <section className={styles.shelf} key={id} id={id}>
          <h2>{t(title)}</h2>
          {renderCards(mode === "listen" ? shelves.listen.slice(0, 13) : mode === "soon" && !upcoming ? shelves.soon.filter(k => k !== "hello") : shelves[mode], mode)}
          {mode === "watch" && (
            <details className={styles.browse}>
              <summary>{t("Explorar todos os vídeos")}</summary>
              <div className={styles.filters}>
                <label>{t("Categoria")}
                  <select value={watchCategory} onChange={(event) => setWatchCategory(event.target.value)}>
                    <option value="">{t("Todas")}</option>
                    {[...new Set(Object.values(watchCategories).flat())].map((category) => (
                      <option key={category} value={category}>{t(category)}</option>
                    ))}
                  </select>
                </label>
                <label>{t("Ano")}
                  <select value={watchYear} onChange={(event) => setWatchYear(event.target.value)}>
                    <option value="">{t("Todos")}</option>
                    {[...new Set(shelves.watch.map((key) => works[key].year).filter(Boolean))].map((year) => (
                      <option key={year}>{year}</option>
                    ))}
                  </select>
                </label>
              </div>
              {renderCards(shelves.watch.filter((key) =>
                (!watchCategory || watchCategories[key]?.includes(watchCategory)) &&
                (!watchYear || String(works[key].year) === watchYear)
              ), mode)}
            </details>
          )}
          {mode === "listen" && (
            <details className={styles.browse}>
              <summary>{t("Explorar a discografia")}</summary>
              <div className={styles.filters}>
                <label>{t("Coleções e faixas")}
                  <select value={listenCategory} onChange={(event) => setListenCategory(event.target.value)}>
                    <option value="">{t("Todas as faixas")}</option>
                    <option value="acordei">Acordei de Mim</option>
                    <option value="other">{t("Outras faixas")}</option>
                  </select>
                </label>
              </div>
              {listenCategory === "acordei" ? (
                <ol className={styles.trackList}>
                  {acordeiCollection.map((key) => (
                    <li key={key}>
                      <strong>{works[key].title}</strong>
                      <div>
                        <button className={styles.button} onClick={() => openWork(key, "listen")}>{t("Ouvir")}</button>
                        {works[key].video && <button className={styles.button} onClick={() => openWork(key, "watch", true)}>{t("Assistir ao clipe")}</button>}
                      </div>
                    </li>
                  ))}
                </ol>
              ) : renderCards(shelves.listen.filter((key) => listenCategory !== "other" || !acordeiCollection.includes(key)), mode)}
            </details>
          )}
        </section>
      ))}

      <dialog
        ref={dialog}
        onPointerDown={event => {
          backdropPress.current = event.target === event.currentTarget;
        }}
        onClick={event => {
          if (backdropPress.current && event.target === event.currentTarget) event.currentTarget.close();
          backdropPress.current = false;
        }}
        className={styles.detail}
        aria-label={work ? t(work.title) : t("Ficha da obra")}
        onClose={() => {
          setSelection(undefined);
          setMediaIndex(undefined);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        {work && (
          <>
            <div className={styles.closeBar}>
              <button className={styles.close} aria-label={t("Fechar")} title={t("Fechar")} onClick={() => dialog.current?.close()}>×</button>
            </div>
            <div className={styles.detailHero}>
              {work.banner !== undefined && <Image src={artwork(work.banner)} alt="" fill sizes="(max-width: 920px) 94vw, 900px" />}
              <div>
                <p className={styles.accent}>{selection?.id === "hello" && upcoming ? dateLabel(en) : t(work.label)}</p>
                <h2>{t(work.title)}</h2>
                <p>{(selection && drafts[selection.id]?.[en ? "descriptionEn" : "description"]) || t(work.description)}</p>
                {selection && selection.id !== "bonequinha" && <Link className={styles.textLink} href={workUrl(selection.id, en)}>{en ? "Full work details" : "Ficha completa da obra"} →</Link>}
              </div>
            </div>
            <div className={styles.detailBody}>
              {selection?.id === "hello" && <Premiere en={en} className={styles.primary}/>}
              {work.notes && <p>{t(work.notes)}</p>}
              {selection && <WorkFestivalHighlights en={en} id={selection.id}/>}
              {groups.map((group) => (
                <section key={group}>
                  <h3>{t(group)}</h3>
                  <div className={styles.mediaChoices}>
                    {media.map((item, index) => item.group === group && (
                      <button key={item.id} className={styles.mediaChoice} aria-pressed={mediaIndex === index} onClick={() => setMediaIndex(index)}>
                        <span className={styles.mediaThumbnail} style={mediaArtwork === undefined ? undefined : { backgroundImage: `url(${artwork(mediaArtwork)})` }}>
                          <Image
                            src={`https://i.ytimg.com/vi/${item.id}/mqdefault.jpg`}
                            alt=""
                            width={320}
                            height={180}
                            unoptimized
                            onError={(event) => { event.currentTarget.hidden = true; }}
                          />
                        </span>
                        <span>{t(item.title)}</span>
                      </button>
                    ))}
                  </div>
                </section>
              ))}
              {playing && (
                <section className={playing.vertical ? styles.verticalPlayer : undefined} aria-label={t("Player da obra")}>
                  <iframe
                    className={playing.vertical ? styles.vertical : undefined}
                    title={t(playing.title)}
                    src={`https://www.youtube-nocookie.com/embed/${playing.id}`}
                    allow="encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                  <a className={styles.button} href={`https://youtu.be/${playing.id}`}>{t("Abrir no YouTube")}</a>
                </section>
              )}
              {work.platforms && (
                <section><h3>{t("Ouvir nas plataformas")}</h3><div className={styles.actions}>
                  {work.platforms.map(({name, url}) => <a key={name + url} className={styles.button} href={url} target="_blank" rel="noreferrer">{t(name)}</a>)}
                </div></section>
              )}
              {(work.credits || work.year) && <section><h3>{t("Créditos")}</h3>
                {work.year && <p>{t("Ano de lançamento")} · {work.year}</p>}
                {work.credits && <p>{t(work.credits)}</p>}
              </section>}
              {work.gallery && (
                <section>
                  <h3>{t("Galeria")}</h3>
                  <div className={styles.gallery}>
                    {work.gallery.map(([name, alt]) => (
                      <button key={name} type="button" onClick={() => setPhoto([name, alt])}>
                        <Image src={artwork(name)} alt={t(alt)} width={160} height={90} />
                      </button>
                    ))}
                  </div>
                </section>
              )}
              {preview && selection && (
                <details className={styles.editor}>
                  <summary>{en ? "Edit preview draft" : "Editar rascunho da ficha"}</summary>
                  <label>{en ? "Square cover (1:1)" : "Capa quadrada (1:1)"}
                    <input type="file" accept="image/png,image/jpeg,image/webp,image/avif" onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      if (file.size > 2_000_000) {
                        setDraftMessage(en ? "Use an image under 2 MB." : "Use uma imagem de até 2 MB.");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onload = () => {
                        if (typeof reader.result === "string") updateDraft({ square: reader.result });
                      };
                      reader.readAsDataURL(file);
                    }} />
                  </label>
                  {drafts[selection.id]?.square && <button type="button" className={styles.button} onClick={() => updateDraft({ square: undefined })}>{en ? "Restore original cover" : "Restaurar capa original"}</button>}
                  <label>Descrição em português
                    <textarea key={selection.id + "-pt"} defaultValue={drafts[selection.id]?.description ?? work.description}
                      onBlur={(event) => { if (event.target.value !== (drafts[selection.id]?.description ?? work.description)) updateDraft({description: event.target.value}); }} />
                  </label>
                  <label>English description
                    <textarea key={selection.id + "-en"} defaultValue={drafts[selection.id]?.descriptionEn ?? catalogueCopy(true, work.description)}
                      onBlur={(event) => { if (event.target.value !== (drafts[selection.id]?.descriptionEn ?? catalogueCopy(true, work.description))) updateDraft({descriptionEn: event.target.value}); }} />
                  </label>
                  <p role="status">{draftMessage || (en ? "Changes stay in this browser until you export them." : "As alterações ficam neste navegador. Exporte para enviar para publicação.")}</p>
                  <button className={styles.button} type="button" onClick={downloadDrafts}>{en ? "Export drafts" : "Exportar rascunhos"}</button>
                </details>
              )}
            </div>
          </>
        )}
      </dialog>
      <dialog ref={lightbox} className={styles.lightbox} aria-label={photo ? t(photo[1]) : t("Galeria")} onClose={() => setPhoto(undefined)}>
        {photo && <>
          <button className={styles.close} onClick={() => lightbox.current?.close()}>{t("Fechar")}</button>
          <Image src={artwork(photo[0])} alt={t(photo[1])} width={1280} height={720} />
        </>}
      </dialog>
    </>
  );
}

