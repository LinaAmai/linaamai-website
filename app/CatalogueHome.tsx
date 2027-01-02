import { Directory } from "./Archive";
import { InternationalFestivalRecords, Seals } from "./components/FestivalAchievements";
import Image from "next/image";
import Link from "next/link";
import Catalogue from "./components/Catalogue";
import InstallAppButton from "./components/InstallAppButton";
import { lina } from "./data/lina";
import styles from "./catalogue.module.css";

export default function CatalogueHome({ en = false }: { en?: boolean }) {
  return (
    <div className={styles.catalogue} lang={en ? "en" : "pt-BR"}>
      <header className={styles.header}>
        <Link href={en ? "/en" : "/"} aria-label={en ? "Lina Amai — home" : "Lina Amai — início"}>
          <Image className={styles.logo} src="/images/lina-logo.webp" alt="Lina Amai" width={2031} height={803} preload />
        </Link>
        <nav aria-label={en ? "Main navigation" : "Navegação principal"}>
          <a href="#assistir">{en ? "Watch" : "Assistir"}</a>
          <a href="#ouvir">{en ? "Listen" : "Ouvir"}</a>
          <Link href={en ? "/en/press" : "/imprensa"}>{en ? "Press" : "Imprensa"}</Link>
          <a href="#agenda">{en ? "Events" : "Agenda"}</a>
          <a href="#portfolio">{en ? "Portfolio" : "Portfólio"}</a>
          <InstallAppButton en={en} className={styles.installApp} />
          <Link className={styles.worldLink} href={en ? "/en/immersion" : "/imersao"}>
            {en ? "Lina’s world" : "Mundo da Lina"}
          </Link>
          <Link className={styles.worldLink} href={en ? "/en/shop" : "/loja"}>{en ? "Shop" : "Loja"}</Link>
          <span className={styles.languages}>
            <Link href="/" hrefLang="pt-BR" aria-current={!en ? "page" : undefined} lang="pt-BR" aria-label="Português">PT</Link>
            <Link href="/en" hrefLang="en" aria-current={en ? "page" : undefined} lang="en" aria-label="English">EN</Link>
          </span>
        </nav>
      </header>
      <main>
        <h1 className="sr-only">{en ? "Lina Amai — Brazilian AI idol and virtual singer" : "Lina Amai — AI idol brasileira e cantora virtual"}</h1>
        <Catalogue en={en} />
        <Directory en={en} />
        <div className={styles.infoGrid}>
          <section id="agenda" className={styles.agenda}>
            <h2>{en ? "Events" : "Agenda"}</h2>
            <div className={styles.eventCards}>
              <InternationalFestivalRecords en={en} home accentClassName={styles.accent} linkClassName={styles.textLink}/>
              <article>
                <p className={styles.accent}>{en ? "Dec 7–10, 2026 · Pinheiro, Maranhão" : "7 a 10 dez 2026 · Pinheiro, Maranhão"}</p>
                <Image src="/selos/baixada.webp" alt="" width={126} height={84} />
                <h3>333 · 3º Baixada Festival de Cinema</h3>
                <p>{en ? "Official selection. " : "Seleção oficial. "}</p>
              </article>
              <article>
                <p className={styles.accent}>{en ? "Through Dec 30, 2026 · Rio de Janeiro" : "Até 30 dez 2026 · Rio de Janeiro"}</p>
                <Image src="/selos/formas-breves.webp" alt={en ? "Official selection" : "Seleção oficial"} width={126} height={84} />
                <h3>333 · VIII Festival Formas Breves</h3>
                <p><strong>{en ? "Gallery 3, Petrobras Futuros" : "Galeria 3, Petrobras Futuros"}</strong></p>
                <p><a className={styles.textLink} href="https://www.petrobrasfuturos.com.br/programacao/festival-formas-breves/">{en ? "Official exhibition program" : "Programação oficial da mostra"}</a></p>
              </article>
              <article>
                <p className={styles.accent}>{en ? "Nov 6–8, 2026 · São Paulo" : "6 a 8 nov 2026 · São Paulo"}</p>
                <Image src="/selos/ai.webp" alt="" width={126} height={84} />
                <h3>333 · AI Film Awards Brasil</h3>
                <p>{en ? "Official selection" : "Seleção oficial"} · Itaú Cultural</p>
              </article>
            </div>
          </section>
          <section id="portfolio">
            <h2>{en ? "Portfolio" : "Portfólio"}</h2>
            <Seals en={en} />
            <Link className={styles.textLink} href={en ? "/en/portfolio" : "/portfolio"}>{en ? "Explore the archive" : "Ver registros e seleções"} →</Link>
            <article>
              <p className={styles.accent}>{en ? "Nov 26, 2026 · Online screening" : "26 de novembro de 2026 · Mostra online"}</p>
              <h3>333 · VIII Festival Formas Breves</h3>
            </article>
            <article>
              <p className={styles.accent}>{en ? "Nov 6–8, 2026 · São Paulo" : "6 a 8 de novembro de 2026 · São Paulo"}</p>
              <h3>333 · AI Film Awards Brasil 2026</h3>
              <p>{en ? "Official selection in the AI Generated Music Video category at Itaú Cultural." : "Seleção oficial na categoria AI Generated Music Video, no Itaú Cultural."}</p>
            </article>
            <article>
              <p className={styles.accent}>{en ? "Oct 28–29, 2026 · São Paulo" : "28 e 29 de outubro de 2026 · São Paulo"}</p>
              <h3>SUPERNÓS · AI Brasil Experience</h3>
              <p>{en ? "Live premiere with SK‑Projects at Anhembi." : "Estreia ao vivo com SK‑Projects, no Anhembi."}</p>
            </article>
          </section>
          <section>
            <h2>{en ? "Meet Lina Amai" : "Conheça Lina Amai"}</h2>
            <p>{en ? "Lina Amai is a Brazilian AI idol, virtual singer and living work of art exploring existence through music, cinema, technology and performance." : lina.description}</p>
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <filter id="ai-brasil-remove-white" colorInterpolationFilters="sRGB">
                  <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 -1.15 0 1.15" />
                </filter>
              </defs>
            </svg>
            <a className={styles.partnerLogo} href="https://linaamai.aibrasil.ai/">
              <Image src="/images/ai-brasil.webp" alt="AI Brasil" width={1102} height={222} />
            </a>
            <p>
              {en ? "Lina is an AI Brasil ambassador and part of its community of Brazilian AI creators." : "Embaixadora da AI Brasil, Lina também faz parte da comunidade de criadores brasileiros de IA."}{" "}
              <a className={styles.textLink} href="https://linaamai.aibrasil.ai/">{en ? "Meet Lina at AI Brasil" : "Conheça a Lina na AI Brasil"}</a>
            </p>
          </section>
        </div>
      </main>
      <footer className={styles.footer}>
        <span>Lina Amai</span>
        <nav aria-label={en ? "Official platforms" : "Plataformas oficiais"}>
          <a href={lina.profiles[0]}>YouTube</a>
          <a href={lina.profiles[5]}>Spotify</a>
          <a href={lina.profiles[3]}>Instagram</a>
          <a href={lina.profiles[1]}>{en ? "More links" : "Mais links"}</a>
        </nav>
      </footer>
    </div>
  );
}
