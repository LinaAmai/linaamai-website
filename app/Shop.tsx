import Link from "next/link";
import styles from "./catalogue.module.css";

const whatsapp = "https://wa.me/5512991141813?text=";

export function Shop({ en = false }: { en?: boolean }) {
  return (
    <main className={`${styles.catalogue} ${styles.shop}`} lang={en ? "en" : "pt-BR"}>
      <nav className={styles.shopNav} aria-label={en ? "Shop navigation" : "Navegação da loja"}>
        <Link className={styles.textLink} href={en ? "/en" : "/"}>Lina Amai</Link>
        <Link href={en ? "/loja" : "/en/shop"} hrefLang={en ? "pt-BR" : "en"}>{en ? "PT" : "EN"}</Link>
      </nav>
      <div className={styles.shopLayout}>
        <figure className={styles.productFigure}>
          <div className={styles.dollArt} role="img" aria-label={en ? "Mini Lina holding a microphone on a black base with a gold Lina Amai nameplate" : "Mini Lina com microfone sobre base preta com plaquinha dourada Lina Amai"} />
          <figcaption>{en ? "Illustration · Figurine in production" : "Imagem ilustrativa · Peça em produção"}</figcaption>
        </figure>
        <div className={styles.shopCopy}>
          <p className={styles.accent}>{en ? "Lina Amai · Official shop" : "Lina Amai · Loja oficial"}</p>
          <h1>Mini Lina</h1>
          <p className={styles.edition}>{en ? "Limited edition · 50 pieces" : "Edição limitada · 50 peças"}</p>
          <p>{en ? "Only 50 figurines of this first design will ever be made. Each 15 cm resin piece is hand-painted, individually numbered and comes with a certificate." : "Só serão produzidas 50 unidades deste primeiro modelo. Cada miniatura de 15 cm é feita em resina, pintada à mão, numerada e acompanhada de certificado."}</p>
          <section className={styles.shopOffer}>
            <p><strong className={styles.shopPrice}>R$ 499</strong> {en ? "per figurine, paid in full" : "à vista por miniatura"}</p>
            <p className={styles.shipping}>{en ? "Shipping is calculated separately." : "Frete calculado à parte."}</p>
          </section>
          <section className={styles.shopOrder}>
            <h2>{en ? "Order directly from Lina Amai" : "Encomende direto com a Lina Amai"}</h2>
            <p>{en ? "Send your postal code and the quantity you want. We’ll confirm availability, delivery time, shipping and payment details before you pay." : "Envie seu CEP e a quantidade desejada. Antes do pagamento, confirmamos a disponibilidade, o prazo, o frete e os dados para pagar."}</p>
            <div className={styles.actions}>
              <a className={styles.primary} href={whatsapp + encodeURIComponent(en ? "Hi! I’d like to order Mini Lina for R$ 499 plus shipping." : "Olá! Quero encomendar a Mini Lina por R$ 499 à vista e consultar o frete.")}>
                {en ? "Order via WhatsApp" : "Encomendar pelo WhatsApp"}
              </a>
              <a className={styles.textLink} href="mailto:linasayuriamai@gmail.com?subject=Mini%20Lina">{en ? "Email Lina" : "Enviar e-mail"}</a>
            </div>
          </section>
        </div>
      </div>
      <section className={styles.shopVideos} aria-labelledby="mini-films">
        <h2 id="mini-films">{en ? "Mini Lina on screen" : "Mini Lina em cena"}</h2>
        <div>
          {["ts1DxI4ZKGQ", "IhwI2eUEDjg"].map((id, i) => (
            <figure key={id}>
              <iframe
                title={`Mini Lina · ${en ? "Film" : "Filme"} 0${i + 1}`}
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                loading="lazy"
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
              />
              <figcaption>
                <a className={styles.textLink} href={`https://youtube.com/shorts/${id}`}>
                  {en ? "Watch on YouTube" : "Assistir no YouTube"} · 0{i + 1} ↗
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
