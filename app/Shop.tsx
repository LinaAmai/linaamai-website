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
          <h1>Mini Lina</h1>
          <p>{en ? "15 cm, cast in resin and hand-painted to order. Limited to 50 numbered pieces with certificates. Image for illustration only." : "15 cm, em resina e pintada à mão sob demanda. Edição de 50 peças numeradas com certificado. Imagem ilustrativa."}</p>
          <section className={styles.shopOffer}>
            <h2>{en ? "Launch offer" : "Oferta de lançamento"}</h2>
            <p><strong className={styles.shopPrice}>R$ 299</strong> {en ? "+ shipping" : "+ frete"}</p>
            <p>{en ? "Until December 31, 2026, or until the first 20 units are sold, whichever comes first. Regular price after the offer: R$ 499 + shipping." : "Até 31/12/2026 ou até a venda das primeiras 20 unidades, o que ocorrer primeiro. Após a oferta, R$ 499 + frete."}</p>
          </section>
          <section className={styles.shopOrder}>
            <h2>{en ? "How to order" : "Como encomendar"}</h2>
            <ol>
              <li>{en ? "Message Eureka Studio 3D with your postal code and desired quantity." : "Chame a Eureka Studio 3D e informe seu CEP e a quantidade desejada."}</li>
              <li>{en ? "Wait for the studio to confirm availability, shipping and the final total before paying." : "Aguarde a confirmação da disponibilidade, do frete e do valor total antes de pagar."}</li>
              <li>{en ? "Send the shipping details in the studio’s private conversation. Production takes 35 calendar days after payment. Delivery time is additional." : "Envie os dados de entrega na conversa privada com o estúdio. A produção leva 35 dias corridos após o pagamento. O prazo de entrega é adicional."}</li>
            </ol>
            <a className={styles.primary} href={studio}>{en ? "Ask Eureka about shipping" : "Consultar frete com a Eureka"}</a>
            <div className={styles.shopOffer}>
              <h2>{en ? "After confirming shipping" : "Após confirmar o frete"}</h2>
              <h3>{en ? "Pay in full via Pix" : "À vista via Pix"}</h3>
              <p>{en ? "Mobile key" : "Chave celular"} <strong>(11) 97178-6801</strong></p>
              <p>Renan Moraes Siqueira · Eureka Studio 3D ({en ? "business account" : "conta jurídica"})</p>
              <h3>{en ? "Card installments with interest" : "Cartão parcelado com juros"}</h3>
              <p>{en ? "The link covers one R$ 299 figurine. Arrange shipping separately with Eureka. Review interest and the total before paying." : "O link cobre uma miniatura de R$ 299. Combine o frete à parte com a Eureka. Confira os juros e o total antes de pagar."}</p>
              <a className={styles.button} href={payment} target="_blank" rel="noopener noreferrer">{en ? "Pay in installments via InfinitePay" : "Parcelar com a InfinitePay"}</a>
            </div>
            <div className={styles.shopOffer}>
              <h2>{en ? "Send your receipt" : "Envie o comprovante"}</h2>
              <p>{en ? "After paying by Pix or card, use one of these private channels." : "Após pagar por Pix ou cartão, envie o comprovante por um destes canais privados."}</p>
              <ul className={styles.receiptLinks}>
                <li><a className={styles.textLink} href={studio}>{en ? "Eureka on Instagram · Direct message" : "Instagram da Eureka · Mensagem privada"}</a></li>
                <li><a className={styles.textLink} href="mailto:linasayuriamai@gmail.com?subject=Mini%20Lina">{en ? "Lina’s email" : "E-mail da Lina"} · linasayuriamai@gmail.com</a></li>
                <li><a className={styles.textLink} href="https://wa.me/5512991141813">{en ? "Lina’s WhatsApp" : "WhatsApp da Lina"} · +55 (12) 99114-1813</a></li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

