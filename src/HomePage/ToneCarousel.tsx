import { useEffect, useMemo, useRef, useState } from "react";

export type Pill = "VERMELHO" | "VIBRANTE" | "NUDE" | "EXPRESSIVO";

export type Slide = {
  id: string;
  bgColor: string;
  circlesImageSrc: string;
  collageImageSrc: string;
  activePill: Pill;
};

const PILL_ORDER: Pill[] = ["VERMELHO", "VIBRANTE", "NUDE", "EXPRESSIVO"];

type Props = {
  slides: Slide[];
  autoplayMs?: number;
};

function preloadSlide(slide: Slide) {
  for (const src of [slide.circlesImageSrc, slide.collageImageSrc]) {
    const image = new Image();
    image.src = src;
  }
}

export default function ToneCarousel({ slides, autoplayMs }: Props) {
  const [index, setIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const animatingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  useEffect(() => {
    setIndex((prev) => (slides.length === 0 ? 0 : Math.min(prev, slides.length - 1)));
  }, [slides.length]);

  const current = slides[index];

  const pillToIndex = useMemo(() => {
    const map = new Map<Pill, number>();
    slides.forEach((s, i) => map.set(s.activePill, i));
    return map;
  }, [slides]);
  const lockAnimation = () => {
    animatingRef.current = true;
    setAnimating(true);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      animatingRef.current = false;
      setAnimating(false);
    }, 450);
  };

  const goTo = (target: number) => {
    if (animatingRef.current) return;
    if (target === index) return;

    lockAnimation();
    setIndex(target);
  };

  const next = () => {
    if (slides.length <= 1) return;
    if (animatingRef.current) return;

    lockAnimation();
    setIndex((prev) => (prev + 1) % slides.length);
  };
  useEffect(() => {
    if (!autoplayMs || slides.length <= 1) return;

    const id = window.setInterval(() => {
      next();
    }, autoplayMs);

    return () => window.clearInterval(id);
  }, [autoplayMs, slides.length]);
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!slides.length || !current) return null;

  return (
    <section className="tone-carousel">
      <div className="tone-carousel__slide" style={{ backgroundColor: current.bgColor }}>
        
        <aside className="tone-carousel__left">
          <h2 className="tone-carousel__title">
            UMA TONALIDADE <br /> PARA CADA LADO TEU
          </h2>

          <img
            className="tone-carousel__circles"
            width={359}
            height={241}
            src={current.circlesImageSrc}
            alt={`Paleta de tons ${current.activePill.toLowerCase()} Lips Lab`}
            decoding="async"
            loading="lazy"
          />

          <p className="tone-carousel__subtitle">
            A cor é expressiva, tal como tu <br />
            Define o tom e inspira-te para criar a tua <br />
            tonalidade personalizada
          </p>

          <div className="tone-carousel__pills">
            {PILL_ORDER.map((pill) => {
              const pillIndex = pillToIndex.get(pill);
              const isActive = current.activePill === pill;

              return (
                <button
                  key={pill}
                  type="button"
                  className={`tone-carousel__pill ${isActive ? "is-active" : ""}`}
                  onPointerEnter={() => pillIndex !== undefined && !isActive && preloadSlide(slides[pillIndex])}
                  onFocus={() => pillIndex !== undefined && !isActive && preloadSlide(slides[pillIndex])}
                  onClick={() => pillIndex !== undefined && goTo(pillIndex)}
                  disabled={animating}
                >
                  {pill}
                </button>
              );
            })}
          </div>
        </aside>

        
        <div className="tone-carousel__right">
          <div className={`tone-carousel__collage ${animating ? "is-animating" : ""}`}>
            <img
              width={813}
              height={768}
              src={current.collageImageSrc}
              alt={`Inspiração visual para tons ${current.activePill.toLowerCase()}`}
              decoding="async"
              loading="lazy"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
