import React, { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import type { BaseOptions } from "./Types";
import { baseGloss, glitterOptions, type GlitterColor } from "./data/builderOptions";
import monthBase from "../../assets/mouthBase.webp";
import infoCircle from "../../assets/info circle.svg";
import "../../styles/CreateBatom.css";
import { useFocusTrap } from "../../hooks/useFocusTrap";

type GlitterBaseType = {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  glitterSelected: number | null;
  setGlitterSelected: React.Dispatch<React.SetStateAction<number | null>>;
  type: string;
  baseSelected: BaseOptions;
  setBaseSelected: React.Dispatch<React.SetStateAction<BaseOptions>>;
};

type InfoContent = {
  title: string;
  paragraphs: string[];
  noteTitle?: string;
  noteLines?: string[];
};

function GlitterBaseSelection({
  step,
  setStep,
  glitterSelected,
  setGlitterSelected,
  type,
  baseSelected,
  setBaseSelected,
}: GlitterBaseType) {
  const categories = useMemo(() => Array.from(new Set(glitterOptions.map((g) => g.category))), []);
  const [preview, setPreview] = useState<GlitterColor | null>(null);
  const [infoKey, setInfoKey] = useState<string | null>(null);
  const infoTitleId = useId();
  const lightboxTitleId = useId();
  const infoDialogRef = useRef<HTMLElement | null>(null);
  const lightboxDialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!preview) return;

    const body = document.body;
    const html = document.documentElement;

    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    return () => {
      body.style.overflow = prevBodyOverflow;
      html.style.overflow = prevHtmlOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [preview]);

  useEffect(() => {
    if (!infoKey) return;

    const body = document.body;
    const html = document.documentElement;

    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    return () => {
      body.style.overflow = prevBodyOverflow;
      html.style.overflow = prevHtmlOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [infoKey]);

  const openLightbox = (g: GlitterColor) => {
    if (glitterSelected === g.id) {
      setGlitterSelected(null);
      return;
    }

    setPreview(g);
  };

  const closeLightbox = () => setPreview(null);

  const confirmSelect = () => {
    if (preview) setGlitterSelected(preview.id);
    setPreview(null);
  };

  const infoKeyForBase = (id: BaseOptions) => `base:${id}`;
  const infoKeyForGlitterCategory = (category: string) => `glitter:${category}`;

  const infoMap: Record<string, InfoContent> = {
    [infoKeyForGlitterCategory("Glitter")]: { title: "GLITTER", paragraphs: ["Adiciona um toque cintilante ao teu produto."] },
    [infoKeyForGlitterCategory("Pérola")]: { title: "PÉROLA", paragraphs: ["Adiciona um acabamento perolado ao teu produto."] },
    ...Object.fromEntries(baseGloss.map((base) => [infoKeyForBase(base.id), { title: base.name, paragraphs: [base.description] }])),
  };

  const openInfo = (key: string) => setInfoKey(key);
  const closeInfo = () => setInfoKey(null);
  const activeInfo: InfoContent | null = infoKey ? infoMap[infoKey] ?? null : null;

  useFocusTrap(infoDialogRef, Boolean(activeInfo), closeInfo);
  useFocusTrap(lightboxDialogRef, Boolean(preview), closeLightbox);

  const nextStep = (stepValue: number) => {
    setStep(stepValue);
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  const handleKeyboardSelect = (event: ReactKeyboardEvent, action: () => void) => {
    if (event.key !== "Enter" && event.key !== " ") return;

    event.preventDefault();
    action();
  };

  const handleToggleBase = (id: BaseOptions) => {
    setBaseSelected((prev) => (prev === id ? "none" : id));
  };

  const renderBaseOption = (base: (typeof baseGloss)[number]) => {
    const isSelected = baseSelected === base.id;

    return (
      <li
        key={base.id}
        className={`base-option-li ${isSelected ? "is-active" : ""}`}
        onClick={() => handleToggleBase(base.id)}
        onKeyDown={(event) => handleKeyboardSelect(event, () => handleToggleBase(base.id))}
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        aria-label={`Selecionar base ${base.name}`}
      >
        <div className="base-option-text">
          <strong>{base.name}</strong>
          <p>{base.description}</p>
        </div>

        <button
          type="button"
          className="glitter-info-btn base-info-btn"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            openInfo(infoKeyForBase(base.id));
          }}
          aria-label={`Ver informação sobre ${base.name}`}
        >
          <img src={infoCircle} alt="" decoding="async" loading="lazy" aria-hidden="true" />
        </button>
      </li>
    );
  };

  const renderGlitterOption = (glitter: GlitterColor) => {
    const isSelected = glitterSelected === glitter.id;

    return (
      <li
        key={glitter.id}
        onClick={() => openLightbox(glitter)}
        onKeyDown={(event) => handleKeyboardSelect(event, () => openLightbox(glitter))}
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        aria-label={`Selecionar pigmento ${glitter.name}`}
      >
        <img src={glitter.img} alt={glitter.name} decoding="async" loading="lazy" />
        <p>{glitter.name.slice(-2)}</p>
      </li>
    );
  };

  return (
    <>
      {step === 0 && type === "gloss" && (
        <section className="texture-selection-section">
          <img src={monthBase} alt="" decoding="async" loading="lazy" aria-hidden="true" />

          <div>
            <span className="title-button">escolhe a BASE</span>

            {type === "gloss" && <ul>{baseGloss.map((base) => renderBaseOption(base))}</ul>}

            <button type="button" className="texture-selection-section-button" onClick={() => nextStep(1)}>
              CONTINUAR!
            </button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="glitter-section">
          <div className="glitter-intro">
            <h2>
              Um toque de brilho faz toda a diferença.
              <br /><br />{" "}
              Pode optar por adicioná-lo ao seu {type === "gloss" ? "Lip Gloss" : "batom"}.
            </h2>
          </div>

          <div className="supplier-glitter-flow">
            <span className="title-button">Escolhe o brilho</span>
            <div className="gliter-container">
              {categories.map((category) => {
                return (
                  <div key={category} className="glliter-selection-div">
                    <h2 className="glitter-title">
                      {category}
                      <button
                        type="button"
                        className="glitter-info-btn"
                        onClick={() => openInfo(infoKeyForGlitterCategory(category))}
                        aria-label={`Ver informação sobre ${category}`}
                      >
                        <img src={infoCircle} alt="" decoding="async" loading="lazy" aria-hidden="true" />
                      </button>
                    </h2>

                    <ul>{glitterOptions.filter((g) => g.category === category).map(renderGlitterOption)}</ul>
                  </div>
                );
              })}
            </div>
            <button type="button" className="continue-button supplier-glitter-continue" onClick={() => nextStep(4)}>
              Continuar
            </button>
          </div>
        </section>
      )}

      {activeInfo && (
        <div
          className="glitter-info-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeInfo();
          }}
        >
          <aside
            ref={infoDialogRef}
            tabIndex={-1}
            className="glitter-info-card"
            onMouseDown={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={infoTitleId}
          >
            <button type="button" className="glitter-info-close" onClick={closeInfo} aria-label="Fechar informação">
              ×
            </button>

            <h3 id={infoTitleId} className="glitter-info-title">
              {activeInfo.title}
            </h3>

            <div className="glitter-info-body">
              {activeInfo.paragraphs.map((text, index) => (
                <p key={`${activeInfo.title}-p-${index}`}>{text}</p>
              ))}

              {activeInfo.noteTitle && <h4 className="glitter-info-note-title">{activeInfo.noteTitle}</h4>}

              {activeInfo.noteLines?.map((text, index) => (
                <p key={`${activeInfo.title}-n-${index}`} className="glitter-info-note-line">
                  {text}
                </p>
              ))}
            </div>
          </aside>
        </div>
      )}

      {preview && (
        <div
          className="glitter-lightbox-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <div
            ref={lightboxDialogRef}
            tabIndex={-1}
            className="glitter-lightbox"
            onMouseDown={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={lightboxTitleId}
          >
            <div className="glitter-lightbox-circle">
              <img src={preview.img} alt={preview.name} className="glitter-lightbox-img" decoding="async" loading="lazy" />
            </div>

            <h3 id={lightboxTitleId} className="glitter-lightbox-name">
              {preview.name}
            </h3>

            <div className="glitter-lightbox-btns">
              <button type="button" className="glitter-lightbox-btn cancel" onClick={closeLightbox}>
                Cancelar
              </button>

              <button type="button" className="glitter-lightbox-btn confirm" onClick={confirmSelect}>
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default GlitterBaseSelection;
