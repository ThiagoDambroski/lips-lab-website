import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import PageSeo from "../components/PageSeo";
import { addCartItem } from "../Cart/utils/cartStorage";
import { buildCartDescription } from "../Cart/utils/cartItems";
import { getMirandaPackShopifyCartTarget, getTirondsShopifyCartTarget, type MirandaPackCharmsCount } from "../config/productsShopify";
import { ROUTES, getMirandaProductPath } from "../config/routes";
import {
  QUEIXA_CRIME_DETAILS,
  TIRONDS_BATOM_DETAILS,
  TIRONDS_GLOSS_DETAILS,
  type TirondsProductDetails,
} from "../data/tirondsProductDetails";
import { MIRANDA_PACK_PRICE } from "../data/mirandaProducts";
import tirondsLogo from "../assets/lipslab-x-tironds-logo.png";
import gallery6382 from "../assets/tironds-campaign/tironds-6382.webp";
import gallery6409 from "../assets/tironds-campaign/tironds-6409.webp";
import gallery6213 from "../assets/tironds-campaign/tironds-6213.webp";
import gallery6268 from "../assets/tironds-campaign/tironds-6268.webp";
import gallery6451 from "../assets/tironds-campaign/tironds-6451.webp";
import gallery6414 from "../assets/tironds-campaign/tironds-6414.webp";
import gallery6323 from "../assets/tironds-campaign/tironds-6323.webp";
import gallery6422 from "../assets/tironds-campaign/tironds-6422.webp";
import galleryCharms from "../assets/miranda-queixa-crime/queixa-crime-charms.webp";
import galleryMiranda from "../assets/miranda-pack/pack-catarina.webp";
import galleryMirandaPose from "../assets/miranda-pack/pack-pose.webp";
import galleryQueixaLipstick from "../assets/miranda-pack/pack-queixa-lipstick.webp";
import "../styles/TirondsGlossPage.css";

type ComboVariant = "original" | "miranda";
type ComboProductId = "queixa-crime" | "batom" | "gloss";
type ComboItem = {
  id: ComboProductId;
  label: string;
  details: TirondsProductDetails;
};

const ORIGINAL_PACK_PRICE = 35;
const CHARMS_PRICE = 2;

const originalGallery = [
  { src: gallery6382, alt: "Tiironds apresenta o combo Lips Lab x Tiironds", contain: false },
  { src: gallery6409, alt: "Batom Nude Perseguição e Lip Gloss Beijinhos à Prima sobre fundo rosa", contain: false },
  { src: gallery6213, alt: "Preparação da edição limitada Lips Lab x Tiironds", contain: false },
  { src: gallery6268, alt: "Lip Gloss Beijinhos à Prima apresentado no laboratório Lips Lab", contain: false },
  { src: gallery6451, alt: "Batom Nude Perseguição aberto ao lado da embalagem", contain: false },
  { src: gallery6414, alt: "Detalhe das embalagens da edição limitada Lips Lab x Tiironds", contain: false },
  { src: gallery6323, alt: "Tiironds apresenta os produtos da edição limitada Lips Lab x Tiironds", contain: false },
];

const mirandaGallery = [
  { src: galleryMiranda, alt: "Catarina Miranda apresenta os produtos do pack Lips Lab x Tiironds", contain: false },
  { src: gallery6451, alt: "Batom Nude Perseguição e a sua embalagem", contain: false },
  { src: gallery6422, alt: "Lip Gloss Beijinhos à Prima com a sua embalagem e charms", contain: false },
  { src: galleryQueixaLipstick, alt: "Batom vermelho Queixa Crime", contain: true },
  { src: galleryCharms, alt: "Batom Queixa Crime com embalagem e charms", contain: true },
  { src: galleryMirandaPose, alt: "Catarina Miranda com os batons e gloss do pack", contain: false },
];

const originalItems: ComboItem[] = [
  { id: "batom", label: "BATOM: “NUDE PERSEGUIÇÃO”", details: TIRONDS_BATOM_DETAILS },
  { id: "gloss", label: "LIP GLOSS: “BEIJINHOS À PRIMA”", details: TIRONDS_GLOSS_DETAILS },
];

const mirandaPackQueixaDetails: TirondsProductDetails = {
  ...QUEIXA_CRIME_DETAILS,
  name: "Queixa Crime",
  fullDescription: QUEIXA_CRIME_DETAILS.fullDescription.filter(
    (paragraph) => !paragraph.includes("elegante bolsa"),
  ),
};

const mirandaItems: ComboItem[] = [
  { id: "queixa-crime", label: "BATOM: “QUEIXA CRIME”", details: mirandaPackQueixaDetails },
  ...originalItems,
];

function formatPrice(value: number) {
  return `${value.toFixed(2).replace(".", ",")}€`;
}

function ProductDetailsPanel({ item }: { item: ComboItem }) {
  return (
    <article id={`tironds-combo-${item.id}-details`} className="tironds-combo-detail">
      <h2 className="tironds-combo-detail__product">{item.details.label}: {item.details.name}</h2>

      <section className="tironds-combo-detail__section">
        <h3>Descrição</h3>
        <div className="tironds-combo-detail__description">
          {item.details.fullDescription.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section className="tironds-combo-detail__section tironds-combo-detail__section--divided">
        <h3>Instruções de segurança</h3>
        <p>{item.details.safety}</p>
      </section>

      <section className="tironds-combo-detail__section tironds-combo-detail__section--divided">
        <h3>Dicas de utilização</h3>
        <ul>
          {item.details.usage.map((tip) => <li key={tip}>{tip}</li>)}
        </ul>
        <p>{item.details.usageFooter}</p>
      </section>

      <section className="tironds-combo-detail__section tironds-combo-detail__section--divided">
        <h3>Ingredientes:</h3>
        <p className="tironds-combo-detail__ingredients">{item.details.ingredients}</p>
      </section>
    </article>
  );
}

export default function TirondsComboPage({ variant = "original" }: { variant?: ComboVariant }) {
  const navigate = useNavigate();
  const isMirandaPack = variant === "miranda";
  const gallery = isMirandaPack ? mirandaGallery : originalGallery;
  const items = isMirandaPack ? mirandaItems : originalItems;
  const productId = isMirandaPack ? "miranda-pack" : "pack";
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [hasGlossCharms, setHasGlossCharms] = useState(false);
  const [hasBatomCharms, setHasBatomCharms] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [expandedProducts, setExpandedProducts] = useState<ComboProductId[]>([]);
  const [detailToScroll, setDetailToScroll] = useState<ComboProductId | null>(null);
  const totalPrice = (isMirandaPack ? MIRANDA_PACK_PRICE : ORIGINAL_PACK_PRICE)
    + (hasGlossCharms ? CHARMS_PRICE : 0)
    + (isMirandaPack && hasBatomCharms ? CHARMS_PRICE : 0);
  const selectedImage = gallery[activeImageIndex % gallery.length];

  useEffect(() => {
    if (isCarouselPaused || gallery.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setActiveImageIndex((current) => (current + 1) % gallery.length);
    }, 4500);

    return () => window.clearTimeout(timer);
  }, [activeImageIndex, isCarouselPaused, gallery]);

  useEffect(() => {
    const nextImage = new Image();
    nextImage.src = gallery[(activeImageIndex + 1) % gallery.length].src;
  }, [activeImageIndex, gallery]);

  useEffect(() => {
    if (!detailToScroll) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(`tironds-combo-${detailToScroll}-details`)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
      setDetailToScroll(null);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [detailToScroll]);

  const toggleProductDetails = (itemId: ComboProductId) => {
    const willOpen = !expandedProducts.includes(itemId);
    setExpandedProducts((current) => willOpen ? [...current, itemId] : current.filter((id) => id !== itemId));
    setDetailToScroll(willOpen ? itemId : null);
  };

  const handleAddToCart = () => {
    const charmsCount: MirandaPackCharmsCount = hasGlossCharms && hasBatomCharms
      ? 2
      : hasGlossCharms || hasBatomCharms
        ? 1
        : 0;
    const details = [
      { label: "Edição", value: "Lips Lab x Tiironds" },
      { label: "Produto", value: isMirandaPack ? "Pack Catarina Miranda" : "Combo Batom & Lip Gloss" },
      ...(isMirandaPack ? [{ label: "Batom 1", value: "Queixa Crime" }] : []),
      { label: isMirandaPack ? "Batom 2" : "Batom", value: "Nude Perseguição" },
      { label: "Lip Gloss", value: "Beijinhos à Prima" },
      ...(isMirandaPack ? [{ label: "Charms no batom", value: hasBatomCharms ? "Sim (+2€)" : "Não" }] : []),
      { label: "Charms no lip gloss", value: hasGlossCharms ? "Sim (+2€)" : "Não" },
    ];

    addCartItem({
      source: "products",
      name: isMirandaPack ? "Pack Catarina Miranda — 2 Batons + Lip Gloss" : "Combo Nude Perseguição + Beijinhos à Prima",
      quantity,
      unitPrice: totalPrice,
      ...(isMirandaPack
        ? getMirandaPackShopifyCartTarget(charmsCount)
        : getTirondsShopifyCartTarget("pack", hasGlossCharms)),
      details,
      description: buildCartDescription(details),
    });

    navigate(ROUTES.cart);
  };

  return (
    <>
      <PageSeo
        config={{
          title: isMirandaPack ? "Pack Catarina Miranda | Lips Lab x Tiironds" : "Combo Batom & Lip Gloss | Lips Lab x Tiironds",
          description: isMirandaPack
            ? "Pack Catarina Miranda com os batons Queixa Crime e Nude Perseguição e o lip gloss Beijinhos à Prima."
            : "Combo da edição limitada Lips Lab x Tiironds com o batom Nude Perseguição e o Lip Gloss Beijinhos à Prima.",
          path: getMirandaProductPath(productId),
        }}
      />
      <Navbar css={1} />

      <main id="main-content" className="tironds-gloss-page tironds-combo-page">
        <div className="tironds-product-back-row">
          <button type="button" className="tironds-product-back" onClick={() => navigate(ROUTES.products)}>
            <span aria-hidden="true">←</span>
            Voltar aos produtos
          </button>
        </div>

        <section className="tironds-gloss-hero" aria-labelledby="tironds-combo-title">
          <div
            className="tironds-gloss-carousel"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onFocus={() => setIsCarouselPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setIsCarouselPaused(false);
            }}
          >
            <div className="tironds-gloss-carousel__viewport" style={{ background: selectedImage.contain ? "#ffffff" : undefined }}>
              <img
                key={selectedImage.src}
                className="tironds-gloss-carousel__image"
                src={selectedImage.src}
                alt={selectedImage.alt}
                loading={activeImageIndex === 0 ? "eager" : "lazy"}
                decoding="async"
                style={{ objectFit: selectedImage.contain ? "contain" : "cover" }}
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

          <div className="tironds-gloss-hero__content tironds-combo-hero__content">
            <img className="tironds-gloss-hero__logo" src={tirondsLogo} alt="Lips Lab x Tiironds" />
            <h1 id="tironds-combo-title" className="tironds-gloss-hero__title">
              {isMirandaPack ? "Pack Catarina Miranda" : "Combo Batom e Lip Gloss"}
            </h1>

            {isMirandaPack && <p><strong>PACK | CATARINA MIRANDA</strong></p>}

            <div className="tironds-combo-options" aria-label="Informação dos produtos do combo">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`tironds-combo-option${expandedProducts.includes(item.id) ? " is-open" : ""}`}
                  onClick={() => toggleProductDetails(item.id)}
                  aria-expanded={expandedProducts.includes(item.id)}
                  aria-controls={`tironds-combo-${item.id}-details`}
                >
                  <span>{item.label}</span>
                  <span className="tironds-combo-option__arrow" aria-hidden="true">↓</span>
                </button>
              ))}
            </div>

            <p className="tironds-gloss-hero__price" aria-live="polite">{formatPrice(totalPrice)}</p>

            {isMirandaPack ? (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className={`tironds-gloss-hero__charms${hasGlossCharms ? " is-selected" : ""}`}
                  onClick={() => setHasGlossCharms((current) => !current)}
                  aria-pressed={hasGlossCharms}
                >
                  ADICIONAR CHARMS: LIP GLOSS (+2€)
                </button>
                <button
                  type="button"
                  className={`tironds-gloss-hero__charms${hasBatomCharms ? " is-selected" : ""}`}
                  onClick={() => setHasBatomCharms((current) => !current)}
                  aria-pressed={hasBatomCharms}
                >
                  ADICIONAR CHARMS: BATOM (+2€)
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={`tironds-gloss-hero__charms${hasGlossCharms ? " is-selected" : ""}`}
                onClick={() => setHasGlossCharms((current) => !current)}
                aria-pressed={hasGlossCharms}
              >
                ADICIONAR CHARMS: LIP GLOSS (+2€)
              </button>
            )}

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

        {expandedProducts.length > 0 && (
          <section className="tironds-combo-details" aria-label="Detalhes dos produtos do combo">
            <div className={`tironds-combo-details__grid${expandedProducts.length === 2 ? " is-double" : ""}`}>
              {items.filter((item) => expandedProducts.includes(item.id)).map((item) => (
                <ProductDetailsPanel key={item.id} item={item} />
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
