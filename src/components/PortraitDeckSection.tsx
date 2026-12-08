import { useEffect, useRef, useState } from 'react';
import { PORTRAIT_CARDS, WEDDING_IMAGES } from '../data/weddingData';
import { PortraitImage } from './PortraitImage';

export function PortraitDeckSection() {
  const [active, setActive] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);
  const exitTimer = useRef<number | undefined>(undefined);

  const total = PORTRAIT_CARDS.length;
  useEffect(() => () => window.clearTimeout(exitTimer.current), []);

  const nextCard = () => {
    if (exitTimer.current !== undefined) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive((prev) => (prev + 1) % total);
      return;
    }
    setExitingIndex(active);
    exitTimer.current = window.setTimeout(() => {
      setActive((prev) => (prev + 1) % total);
      setExitingIndex(null);
      exitTimer.current = undefined;
    }, 220);
  };

  const prevCard = () => {
    if (exitTimer.current !== undefined) return;
    setActive((prev) => (prev - 1 + total) % total);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerStartXRef.current = e.clientX;
    didSwipeRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || pointerStartXRef.current === null) return;
    const diff = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    if (diff < -35) {
      didSwipeRef.current = true;
      nextCard();
    } else if (diff > 35) {
      didSwipeRef.current = true;
      prevCard();
    }
  };

  const handleDeckClick = () => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    nextCard();
  };

  const getCardStyle = (index: number): React.CSSProperties => {
    if (exitingIndex === index) {
      return {
        zIndex: 50,
        transform: 'translateX(120px) rotate(12deg) scale(0.92)',
        opacity: 0,
      };
    }
    const offset = (index - active + total) % total;
    if (offset === 0) {
      return {
        zIndex: 40,
        transform: 'translateY(0px) rotate(0deg) scale(1)',
        opacity: 1,
      };
    }
    if (offset === 1) {
      return {
        zIndex: 30,
        transform: 'translateY(10px) translateX(10px) rotate(3deg) scale(0.96)',
        opacity: 0.92,
      };
    }
    if (offset === 2) {
      return {
        zIndex: 20,
        transform: 'translateY(18px) translateX(-10px) rotate(-3deg) scale(0.92)',
        opacity: 0.82,
      };
    }
    return {
      zIndex: 10,
      transform: 'translateY(24px) scale(0.88)',
      opacity: 0.7,
    };
  };

  return (
    <>
      <section
        id="portraits"
        className="relative bg-secondary bg-mosaic-olive text-on-secondary px-page-margin md:px-gutter-xl py-section overflow-hidden"
      >
        {/* Atmospheric Photo Background with Olive Scrim & Mosaic */}
        <PortraitImage
          src={WEDDING_IMAGES.kebaya}
          alt=""
          ariaHidden
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div className="pointer-events-none absolute inset-0 bg-secondary/85 bg-mosaic-olive" aria-hidden="true" />

        {/* Floating Corner Mandala, Mosaic Star Rosettes, Florals & Sparkles */}
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -top-10 -left-10 w-36 md:w-44 text-accent/20 animate-slow-spin"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect
            x="26"
            y="26"
            width="68"
            height="68"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            transform="rotate(45 60 60)"
          />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -bottom-10 -right-10 w-36 md:w-44 text-accent/20 animate-slow-spin"
          aria-hidden="true"
        >
          <use href="#mosaic-star-rosette" />
        </svg>
        <svg
          viewBox="0 0 110 110"
          className="pointer-events-none absolute -right-3 top-6 w-24 md:w-32 animate-sway scale-x-[-1]"
          aria-hidden="true"
        >
          <use href="#floral-cluster" />
        </svg>
        <svg
          viewBox="0 0 110 110"
          className="pointer-events-none absolute -left-3 bottom-6 w-24 md:w-32 animate-sway-delayed"
          aria-hidden="true"
        >
          <use href="#floral-cluster" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-24 left-[15%] w-5 h-5 animate-twinkle"
          aria-hidden="true"
        >
          <use href="#gold-sparkle" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute bottom-20 right-[16%] w-4 h-4 animate-twinkle-delayed"
          aria-hidden="true"
        >
          <use href="#gold-sparkle" />
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center reveal-on-scroll">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary text-center mb-gutter-xs">
            Portrait of us
          </h2>
          <svg viewBox="0 0 240 32" className="w-44 h-5 text-accent/80 mb-gutter-sm" aria-hidden="true">
            <use href="#calligraphy-flourish" />
          </svg>
          <p className="font-body text-body-lg italic text-on-secondary/80 text-center mb-gutter-lg">
            Swipe left/right or tap the arrows to shuffle our pre-wedding deck
          </p>

          {/* Interactive Swipeable 3D Card Deck Container */}
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => { pointerStartXRef.current = null; }}
            onClick={handleDeckClick}
            role="region"
            aria-label="Pre-wedding photo card deck"
            className="relative w-[264px] max-w-[calc(100%_-_20px)] sm:w-[300px] md:w-[340px] h-[370px] sm:h-[416px] md:h-[460px] mx-auto touch-pan-y cursor-grab active:cursor-grabbing select-none"
          >
            {PORTRAIT_CARDS.map((card, i) => (
              <figure
                key={card.id}
                style={getCardStyle(i)}
                aria-hidden={i !== active}
                className="deck-card absolute inset-0 rounded-lg overflow-hidden border-4 border-surface shadow-2xl bg-surface p-gutter-xs flex flex-col"
              >
                <div className="w-full min-h-0 flex-1 overflow-hidden border border-accent/60 rounded-sm">
                  <PortraitImage
                    src={card.src}
                    alt={card.alt}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </div>
                <figcaption className="pt-gutter-xs pb-gutter-xs text-center font-body text-body-lg italic text-primary">
                  {card.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Deck Controls */}
          <div className="flex items-center gap-gutter-md mt-gutter-lg">
            <button
              type="button"
              onClick={prevCard}
              aria-label="Previous photo card"
              className="w-11 h-11 rounded-full border border-on-secondary/40 text-on-secondary flex items-center justify-center hover:bg-primary transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <span role="status" className="font-label text-label-sm uppercase tracking-widest text-on-secondary tabular-nums">
              {active + 1} / {total}
            </span>
            <button
              type="button"
              onClick={nextCard}
              aria-label="Next photo card"
              className="w-11 h-11 rounded-full border border-on-secondary/40 text-on-secondary flex items-center justify-center hover:bg-primary transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Geometric Mosaic Tile Border Band */}
      <div className="bg-mosaic-tile-band h-3 w-full border-y border-accent/40" aria-hidden="true" />
    </>
  );
}
