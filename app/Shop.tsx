import Link from "next/link";
import styles from "./catalogue.module.css";

const studio = "https://www.instagram.com/eurekastudio3d/";
const payment = "https://link.infinitepay.io/renan-moraes-e4a/VC1D-6xLWFFpKYt-299,00";

export function Shop({ en = false }: { en?: boolean }) {
  return (
    <main className={`${styles.catalogue} ${styles.shop}`} lang={en ? "en" : "pt-BR"}>
      <nav className={styles.shopNav} aria-label={en ? "Shop navigation" : "Navegação da loja"}>
        <Link className={styles.textLink} href={en ? "/en" : "/"}>Lina Amai</Link>
        <Link href={en ? "/loja" : "/en/shop"} hrefLang={en ? "pt-BR" : "en"}>{en ? "PT" : "EN"}</Link>
      </nav>
      <div className={styles.shopLayout}>
        <div className={styles.dollArt} role="img" aria-label={en ? "Lina Amai figurine with microphone and display base" : "Bonequinha Lina Amai com microfone e base"} />
        <div className={styles.shopCopy}>
          <p className={styles.accent}>Lina Amai × Eureka Studio 3D</p>
          <h1>{en ? "Lina Amai figurine" : "A Lina virou bonequinha!"}</h1>
          <p>{en ? "15 cm, cast in resin and hand-painted to order. Every figurine is numbered and comes with a certificate." : "15 cm, em resina e pintada à mão sob demanda. Todas as unidades são numeradas e acompanham certificado."}</p>
          <section className={styles.shopOffer}>
            <h2>{en ? "Launch offer" : "Oferta de lançamento"}</h2>
            <p><strong className={styles.shopPrice}>R$ 299</strong> {en ? "via Pix + shipping" : "à vista via Pix + frete"}</p>
            <p>{en ? "Until December 31, 2026, or until the first 20 units are sold, whichever comes first. Regular price after the offer: R$ 499 + shipping." : "Até 31/12/2026 ou até a venda das primeiras 20 unidades, o que ocorrer primeiro. Após a oferta, R$ 499 + frete."}</p>
          </section>
          <section className={styles.shopOrder}>
            <h2>{en ? "How to order" : "Como encomendar"}</h2>
            <ol>
              <li>{en ? "Message Eureka Studio 3D with your postal code and desired quantity." : "Chame a Eureka Studio 3D e informe seu CEP e a quantidade desejada."}</li>
              <li>{en ? "Wait for the studio to confirm availability, shipping and the final total before paying." : "Aguarde a confirmação da disponibilidade, do frete e do valor total antes de pagar."}</li>
              <li>{en ? "Send the shipping details in the studio’s private conversation. The order ships within 35 calendar days after payment confirmation." : "Envie os dados de entrega na conversa privada com o estúdio. O envio é feito em até 35 dias corridos após a confirmação do pagamento."}</li>
            </ol>
            <a className={styles.primary} href={studio}>{en ? "Order with Eureka on Instagram" : "Encomendar com a Eureka no Instagram"}</a>
            <details className={styles.browse}>
              <summary>{en ? "Payment options after confirmation" : "Formas de pagamento após a confirmação"}</summary>
              <p>{en ? "Pix to Eureka Studio 3D — Renan Moraes Siqueira (business account). Mobile key: (11) 97178-6801." : "Pix para Eureka Studio 3D — Renan Moraes Siqueira (conta jurídica). Chave celular (11) 97178-6801."}</p>
              <p>{en ? "For card installments, confirm the link and shipping with the studio. The payment screen shows the installment terms." : "Para parcelar, confirme o link e o frete com o estúdio. Confira as condições de parcelamento na tela de pagamento."}</p>
              <a className={styles.button} href={payment}>{en ? "Open InfinitePay launch payment link" : "Abrir link InfinitePay da oferta"}</a>
            </details>
          </section>
        </div>
      </div>
    </main>
  );
}

