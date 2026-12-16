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
        <figure className={styles.productFigure}>
          <div className={styles.dollArt} role="img" aria-label={en ? "Mini Lina holding a microphone on a black base with a gold Lina Amai nameplate" : "Mini Lina com microfone sobre base preta com plaquinha dourada Lina Amai"} />
          <figcaption>{en ? "Illustration · Figurine in production" : "Imagem ilustrativa · Peça em produção"}</figcaption>
        </figure>
        <div className={styles.shopCopy}>
          <p className={styles.accent}>Lina Amai × Eureka Studio 3D</p>
          <h1>Mini Lina</h1>
          <p className={styles.edition}>{en ? "Limited edition · 50 pieces" : "Edição limitada · 50 peças"}</p>
          <p>{en ? "Only 50 figurines of this first design will ever be made. Each 15 cm resin piece is hand-painted, individually numbered and comes with a certificate." : "Só serão produzidas 50 unidades deste primeiro modelo. Cada miniatura de 15 cm é feita em resina, pintada à mão, numerada e acompanhada de certificado."}</p>
          <section className={styles.shopOffer}>
            <h2>{en ? "Launch offer" : "Oferta de lançamento"}</h2>
            <p><strong className={styles.shopPrice}>R$ 299</strong> {en ? "per figurine" : "por miniatura"}</p>
            <p className={styles.shipping}><strong>{en ? "Shipping is paid separately." : "Frete pago à parte."}</strong> {en ? "Once your Mini Lina is ready, you’ll agree on the shipping cost with Renan at Eureka Studio 3D and pay it before dispatch." : "Quando a Mini Lina estiver pronta, você combina o valor do frete com o Renan da Eureka Studio 3D e paga antes do envio."}</p>
            <p>{en ? "Until December 31, 2026, or until the first 20 units are sold, whichever comes first. Regular price after the offer: R$ 499 + shipping." : "Até 31/12/2026 ou até a venda das primeiras 20 unidades, o que ocorrer primeiro. Após a oferta, R$ 499 + frete."}</p>
          </section>
          <section className={styles.shopOrder}>
            <h2>{en ? "How to order" : "Como encomendar"}</h2>
            <ol>
              <li>{en ? "Confirm availability and the number of figurines with Eureka Studio 3D." : "Confirme com a Eureka Studio 3D a disponibilidade e a quantidade desejada."}</li>
              <li>{en ? "Pay for the figurine by Pix or card and send your receipt privately." : "Pague apenas a miniatura por Pix ou cartão e envie o comprovante em mensagem privada."}</li>
              <li>{en ? "Production takes 35 calendar days after payment. Shipping time is additional." : "A produção leva 35 dias corridos após o pagamento. O prazo de transporte é adicional."}</li>
            </ol>
            <a className={styles.primary} href={studio}>{en ? "Contact Eureka" : "Falar com a Eureka"}</a>
            <div className={styles.shopOffer}>
              <h2>{en ? "Pay for your Mini Lina" : "Pagamento da Mini Lina"}</h2>
              <h3>{en ? "Pay in full via Pix" : "À vista via Pix"}</h3>
              <p>{en ? "Mobile key" : "Chave celular"} <strong>(11) 97178-6801</strong></p>
              <p>Renan Moraes Siqueira · Eureka Studio 3D ({en ? "business account" : "conta jurídica"})</p>
              <h3>{en ? "Card installments with interest" : "Cartão parcelado com juros"}</h3>
              <p>{en ? "The InfinitePay link has a fixed price of R$ 299 for one figurine, excluding shipping. Check the interest and total before paying." : "O link da InfinitePay tem valor fixo de R$ 299 para uma miniatura, sem frete. Confira os juros e o total antes de pagar."}</p>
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

