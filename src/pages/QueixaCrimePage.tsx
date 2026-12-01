import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import PageSeo from "../components/PageSeo";
import { addCartItem } from "../Cart/utils/cartStorage";
import { buildCartDescription } from "../Cart/utils/cartItems";
import { getTirondsShopifyCartTarget } from "../config/productsShopify";
import { ROUTES, getMirandaProductPath } from "../config/routes";
import { QUEIXA_CRIME_DETAILS } from "../data/tirondsProductDetails";
import { QUEIXA_CRIME_PRICE } from "../data/mirandaProducts";
import tirondsLogo from "../assets/lipslab-x-tironds-logo.png";
import galleryCatarina from "../assets/miranda-queixa-crime/queixa-crime-catarina.webp";
import galleryLips from "../assets/miranda-queixa-crime/queixa-crime-lips.webp";
import galleryBag from "../assets/miranda-queixa-crime/queixa-crime-bag.webp";
import galleryCharms from "../assets/miranda-queixa-crime/queixa-crime-charms.webp";
import galleryLab from "../assets/tironds-campaign/tironds-6196.webp";
import galleryPose from "../assets/miranda-queixa-crime/queixa-crime-pose.webp";
import "../styles/TirondsGlossPage.css";

const CHARMS_PRICE = 2;

const gallery = [
  { src: galleryCatarina, alt: "Catarina Miranda apresenta o batom vermelho Queixa Crime" },
  { src: galleryLips, alt: "Catarina Miranda aplica o batom Queixa Crime" },
  { src: galleryBag, alt: "Batom Queixa Crime e bolsa vermelha de transporte" },
  { src: galleryCharms, alt: "Embalagem do batom Queixa Crime com charms" },
  { src: galleryLab, alt: "Preparação de produtos no laboratório Lips Lab" },
  { src: galleryPose, alt: "Catarina Miranda com o batom Queixa Crime da coleção Lips Lab x Tiironds" },
] as const;

const formatPrice = (value: number) => `${value.toFixed(2).replace(".", ",")}€`;

export default function QueixaCrimePage() {
  const navigate = useNavigate();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [hasCharms, setHasCharms] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const totalPrice = QUEIXA_CRIME_PRICE + (hasCharms ? CHARMS_PRICE : 0);

  useEffect(() => {
    if (isCarouselPaused || gallery.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setActiveImageIndex((current) => (current + 1) % gallery.length);
    }, 4500);

    return () => window.clearTimeout(timer);
  }, [activeImageIndex, isCarouselPaused]);

  useEffect(() => {
    const nextImage = new Image();
    nextImage.src = gallery[(activeImageIndex + 1) % gallery.length].src;
  }, [activeImageIndex]);

  const handleAddToCart = () => {
    const details = [
      { label: "Edição", value: "Lips Lab x Tiironds" },
      { label: "Produto", value: "Queixa Crime" },
      { label: "Bolsa", value: "Incluída (cor sortida)" },
      { label: "Acabamento", value: "Mate" },
      { label: "Aroma", value: "Trufa de framboesa" },
      { label: "Charms", value: hasCharms ? "Sim (+2€)" : "Não" },
    ];

    addCartItem({
      source: "products",
      name: "Queixa Crime + Bolsa — Batom",
      quantity,
      unitPrice: totalPrice,
      ...getTirondsShopifyCartTarget("queixa-crime", hasCharms),
      details,
      description: buildCartDescription(details),
    });

    navigate(ROUTES.cart);
  };

  return (
    <>
      <PageSeo
        config={{
          title: "Queixa Crime + Bolsa | Lips Lab x Tiironds",
          description:
            "Batom vermelho Queixa Crime de acabamento mate, com aroma a trufa de framboesa e bolsa incluída, na coleção Lips Lab x Tiironds.",
          path: getMirandaProductPath("queixa-crime"),
        }}
      />
      <Navbar css={1} />

      <main id="main-content" className="tironds-gloss-page">
        <div className="tironds-product-back-row">
          <button type="button" className="tironds-product-back" onClick={() => navigate(ROUTES.products)}>
            <span aria-hidden="true">←</span>
            Voltar aos produtos
          </button>
        </div>

        <section className="tironds-gloss-hero" aria-labelledby="queixa-crime-title">
          <div
            className="tironds-gloss-carousel"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onFocus={() => setIsCarouselPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setIsCarouselPaused(false);
            }}
          >
            <div
              className="tironds-gloss-carousel__viewport"
              style={{ background: activeImageIndex === 2 || activeImageIndex === 3 ? "#ffffff" : undefined }}
            >
              <img
                key={gallery[activeImageIndex].src}
                className="tironds-gloss-carousel__image"
                src={gallery[activeImageIndex].src}
                alt={gallery[activeImageIndex].alt}
                loading={activeImageIndex === 0 ? "eager" : "lazy"}
                decoding="async"
                style={{ objectFit: activeImageIndex === 2 || activeImageIndex === 3 ? "contain" : "cover" }}
              />

              <button
                type="button"
                className="tironds-gloss-carousel__control tironds-gloss-carousel__control--previous"
                onClick={() => setActiveImageIndex((current) => (current - 1 + gallery.length) % gallery.length)}
                aria-label="Fotografia anterior"
              >
                ‹
              </button>
              <button
                type="button"
                className="tironds-gloss-carousel__control tironds-gloss-carousel__control--next"
                onClick={() => setActiveImageIndex((current) => (current + 1) % gallery.length)}
                aria-label="Fotografia seguinte"
              >
                ›
              </button>
            </div>

            <div className="tironds-gloss-carousel__dots" aria-label="Selecionar fotografia">
              {gallery.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className={`tironds-gloss-carousel__dot${index === activeImageIndex ? " is-active" : ""}`}
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`Mostrar fotografia ${index + 1}`}
                  aria-current={index === activeImageIndex ? "true" : undefined}
                />
              ))}
            </div>
          </div>

          <div className="tironds-gloss-hero__content">
            <img className="tironds-gloss-hero__logo" src={tirondsLogo} alt="Lips Lab x Tiironds" />
            <h1 id="queixa-crime-title" className="tironds-gloss-hero__title">Queixa Crime + Bolsa</h1>

            <div className="tironds-gloss-hero__copy">
              <p><strong>QUEIXA CRIME + BOLSA | CATARINA MIRANDA</strong></p>
              <p>Perfeito para quem não tem medo de ousar e procura um vermelho intenso, poderoso e cheio de personalidade.</p>
              <p>Com acabamento mate, alta pigmentação e longa duração, combina uma cor marcante com aditivos suavizantes que proporcionam conforto aos lábios.</p>
              <p>O irresistível aroma de trufa de framboesa acrescenta um toque doce e sofisticado a cada aplicação.</p>
              <p>E porque cada detalhe importa, o batom inclui uma elegante bolsa para o guardar e transportar, tornando-o ainda mais especial. A bolsa está incluída na compra e é oferecida numa cor sortida.</p>
            </div>

            <button
              type="button"
              className={`tironds-gloss-hero__charms${hasCharms ? " is-selected" : ""}`}
              onClick={() => setHasCharms((current) => !current)}
              aria-pressed={hasCharms}
            >
              ADICIONAR CHARMS: BATOM (+2€)
            </button>

            <p className="tironds-gloss-hero__price" aria-live="polite">{formatPrice(totalPrice)}</p>

            <div className="tironds-gloss-hero__purchase">
              <button type="button" className="tironds-gloss-hero__cart" onClick={handleAddToCart}>
                ADICIONAR AO CARRINHO
              </button>

              <div className="tironds-gloss-quantity" aria-label="Quantidade">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  disabled={quantity === 1}
                  aria-label="Diminuir quantidade"
                >
                  −
                </button>
                <output aria-live="polite">{quantity}</output>
                <button type="button" onClick={() => setQuantity((current) => current + 1)} aria-label="Aumentar quantidade">
                  +
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="products-info tironds-gloss-info" aria-labelledby="queixa-crime-description-title">
          <h2 id="queixa-crime-description-title" className="products-info__title">Descrição</h2>
          <p className="products-info__description">{QUEIXA_CRIME_DETAILS.fullDescription[0]}</p>

          <details className="products-info__more">
            <summary className="products-info__learn-more">Saber mais</summary>
            <div className="products-info__more-content tironds-gloss-info__description-more">
              {QUEIXA_CRIME_DETAILS.fullDescription.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </details>

          <div className="products-info__accordion">
            <details className="products-info__details">
              <summary className="products-info__summary">
                <span>Instruções de segurança</span>
                <span className="products-info__arrow" aria-hidden="true">›</span>
              </summary>
              <div className="products-info__content"><p>{QUEIXA_CRIME_DETAILS.safety}</p></div>
            </details>

            <details className="products-info__details">
              <summary className="products-info__summary">
                <span>Dicas de utilização</span>
                <span className="products-info__arrow" aria-hidden="true">›</span>
              </summary>
              <div className="products-info__content">
                <ul>
                  {QUEIXA_CRIME_DETAILS.usage.map((tip) => <li key={tip}>{tip}</li>)}
                </ul>
                <p>{QUEIXA_CRIME_DETAILS.usageFooter}</p>
              </div>
            </details>

            <details className="products-info__details">
              <summary className="products-info__summary">
                <span>Ingredientes</span>
                <span className="products-info__arrow" aria-hidden="true">›</span>
              </summary>
              <div className="products-info__content"><p>{QUEIXA_CRIME_DETAILS.ingredients}</p></div>
            </details>
          </div>
        </section>
      </main>
    </>
  );
}
