"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { highlights, shelves, works } from "../data/catalogue";
import { catalogueCopy } from "./catalogue-copy";
import styles from "../catalogue.module.css";

type Mode = keyof typeof shelves;

const rows: { mode: Mode; id: string; title: string }[] = [
  { mode: "watch", id: "assistir", title: "Assistir" },
  { mode: "listen", id: "ouvir", title: "Ouvir" },
  { mode: "soon", id: "em-breve", title: "Em breve" },
  { mode: "extras", id: "trajetoria", title: "Da trajetória" },
];

function artwork(source: string | number) {
  return `/catalogo/${source}.webp`;
}

type Draft = { square?: string; description?: string; descriptionEn?: string };

export default function Catalogue({ en = false }: { en?: boolean }) {
  const t = (text: string) => catalogueCopy(en, text);
  const preview = process.env.NEXT_PUBLIC_CATALOGUE_PREVIEW === "1";
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [draftMessage, setDraftMessage] = useState("");
  const [photo, setPhoto] = useState<[string, string]>();
  const lightbox = useRef<HTMLDialogElement>(null);
  const draftKey = "lina-catalogue-drafts";
  useEffect(() => {
    if (!preview) return;
    try {
      setDrafts(JSON.parse(localStorage.getItem(draftKey) ?? "{}"));
    } catch {}
  }, [preview]);
  const [highlight, setHighlight] = useState(highlights[0]);
  const [selection, setSelection] = useState<{ id: string; mode: Mode }>();
  const [mediaIndex, setMediaIndex] = useState<number>();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const featured = works[highlight];
  const work = selection && works[selection.id];
  const media = selection?.mode === "listen"
    ? [...(work?.audio ?? []), ...(work?.video ?? [])]
    : [...(work?.video ?? []), ...(work?.audio ?? [])];
  const groups = [...new Set(media.map((item) => item.group))];
  const playing = mediaIndex === undefined ? undefined : media[mediaIndex];

  function updateDraft(change: Partial<Draft>) {
    if (!selection) return;
    try {
      const current: Record<string, Draft> = JSON.parse(localStorage.getItem(draftKey) ?? "{}");
      const next = { ...current, [selection.id]: { ...current[selection.id], ...change } };
      localStorage.setItem(draftKey, JSON.stringify(next));
      setDrafts(next);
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
    setMediaIndex(showPlayer || mode === "listen" ? 0 : undefined);
  }

  return (
    <>
      <section className={styles.hero} aria-label={t("Destaques")}>
        {featured.banner !== undefined && <Image
          key={featured.banner}
          src={artwork(featured.banner)}
          alt=""
          fill
          sizes="100vw"
          preload={highlight === highlights[0]}
          className={styles.heroImage}
        />}
        <div className={styles.heroCopy}>
          <p className={styles.accent}>{t(featured.label)}</p>
          <h2>{featured.title}</h2>
          <p>{drafts[highlight]?.[en ? "descriptionEn" : "description"] || t(featured.description)}</p>
          <div className={styles.actions}>
            {featured.video && (
              <button className={styles.primary} onClick={() => openWork(highlight, "watch", true)}>{t("Assistir")}</button>
            )}
            {featured.audio && (
              <button className={styles.primary} onClick={() => openWork(highlight, "listen", true)}>{t("Ouvir")}</button>
            )}
            <button className={styles.button} onClick={() => openWork(highlight, "watch")}>{t("Ver ficha")}</button>
            <Link className={styles.button} href={en ? "/en/immersion" : "/imersao"}>{t("Entrar no mundo da Lina")}</Link>
          </div>
        </div>
        <div className={styles.highlights} aria-label={t("Escolher destaque")}>
          {highlights.map((id) => (
            <button key={id} aria-pressed={highlight === id} onClick={() => setHighlight(id)}>{works[id].title}</button>
          ))}
        </div>
      </section>

      {rows.map(({ mode, id, title }) => (
        <section className={styles.shelf} key={id} id={id}>
          <h2>{t(title)}</h2>
          <div className={styles.cards}>
            {shelves[mode].map((key) => {
              const item = works[key];
              const source = mode === "listen" ? item.square ?? item.poster : item.poster;
              const cover = (mode === "listen" ? drafts[key]?.square : undefined)
                ?? (source === undefined ? undefined : artwork(source));
              return (
                <button className={styles.card} key={key} onClick={() => openWork(key, mode)}>
                  <span className={mode === "listen" ? styles.square : mode === "extras" || mode === "soon" || item.portraitPoster || typeof item.poster === "number" ? styles.poster : styles.landscape}>
                    {cover
                      ? <Image src={cover} unoptimized={cover.startsWith("data:")} alt="" fill sizes="(max-width: 640px) 44vw, 240px" />
                      : <span className={styles.pendingArtwork} aria-hidden="true">{item.title}</span>}
                  </span>
                  <span className={styles.cardCopy}>
                    <strong>{item.title}</strong>
                    <span>{t(mode === "listen" && key === "hello" ? "Versão original de 2025" : item.label)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}

      <dialog
        ref={dialog}
        className={styles.detail}
        aria-label={work?.title ?? t("Ficha da obra")}
        onClose={() => {
          setSelection(undefined);
          setMediaIndex(undefined);
          trigger.current?.focus();
        }}
      >
        {work && (
          <>
            <div className={styles.detailHero}>
              {work.banner !== undefined && <Image src={artwork(work.banner)} alt="" fill sizes="(max-width: 920px) 94vw, 900px" />}
              <button className={styles.close} onClick={() => dialog.current?.close()}>{t("Fechar")}</button>
              <div>
                <p className={styles.accent}>{t(work.label)}</p>
                <h2>{work.title}</h2>
                <p>{(selection && drafts[selection.id]?.[en ? "descriptionEn" : "description"]) || t(work.description)}</p>
              </div>
            </div>
            <div className={styles.detailBody}>
              {work.notes && <p>{t(work.notes)}</p>}
              {groups.map((group) => (
                <section key={group}>
                  <h3>{t(group)}</h3>
                  <div className={styles.actions}>
                    {media.map((item, index) => item.group === group && (
                      <button key={item.id} className={styles.button} aria-pressed={mediaIndex === index} onClick={() => setMediaIndex(index)}>
                        {t(item.title)}
                      </button>
                    ))}
                  </div>
                </section>
              ))}
              {playing && (
                <section aria-label={t("Player da obra")}>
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
