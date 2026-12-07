import { WEDDING_IMAGES } from '../data/weddingData';
import { PortraitImage } from './PortraitImage';

export function HeroSection() {
  return (
    <>
      <section
        id="home"
        aria-label="Pre-Wedding Film"
        className="relative w-full h-[340px] sm:h-[420px] md:h-[520px] bg-secondary overflow-hidden"
      >
        <PortraitImage
          src={WEDDING_IMAGES.portraitClosing}
          alt="Putri and Teddy pre-wedding film preview"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none animate-ken-burns"
        />

        {/* Corner Gold Filigree & Twinkling Sparkles */}
        <svg
          viewBox="0 0 60 60"
          className="pointer-events-none absolute top-gutter-md left-gutter-md w-12 h-12 opacity-80"
          aria-hidden="true"
        >
          <use href="#corner-filigree" />
        </svg>
        <svg
          viewBox="0 0 60 60"
          className="pointer-events-none absolute top-gutter-md right-gutter-md w-12 h-12 opacity-80 scale-x-[-1]"
          aria-hidden="true"
        >
          <use href="#corner-filigree" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-20 left-[18%] w-5 h-5 animate-twinkle"
          aria-hidden="true"
        >
          <use href="#gold-sparkle" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-24 right-[20%] w-4 h-4 animate-twinkle-delayed"
          aria-hidden="true"
        >
          <use href="#gold-sparkle" />
        </svg>

        <div className="absolute inset-0 bg-primary/45 flex flex-col items-center justify-end text-center p-gutter-lg md:p-gutter-xl gap-gutter-xs">
          <span className="inline-flex items-center gap-gutter-xs bg-on-surface/75 text-surface border border-accent/50 rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase tracking-widest">
            <span className="material-symbols-outlined text-body-md text-accent" aria-hidden="true">
              movie
            </span>
            <span>Pre-Wedding Film</span>
          </span>
          <svg viewBox="0 0 240 32" className="w-44 h-6 text-accent/90" aria-hidden="true">
            <use href="#calligraphy-flourish" />
          </svg>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary">
            Putri &amp; Teddy
          </h1>
          <p className="font-body text-body-lg italic text-on-primary/90">
            December 12, 2026 • Jakarta Selatan
          </p>
        </div>
      </section>

      {/* Running Calligraphic Typographic Ribbon */}
      <div
        className="bg-secondary text-accent border-y border-accent/40 py-gutter-xs overflow-hidden whitespace-nowrap"
        aria-hidden="true"
      >
        <div className="animate-ribbon inline-flex items-center gap-gutter-lg font-body text-body-lg italic tracking-wider">
          <span>The Wedding of Putri &amp; Teddy</span>
          <span>✦</span>
          <span>Saturday, December 12, 2026</span>
          <span>✦</span>
          <span>Aldevco Octagon Building, Jakarta</span>
          <span>✦</span>
          <span>Forever &amp; Always</span>
          <span>✦</span>
          <span>The Wedding of Putri &amp; Teddy</span>
          <span>✦</span>
          <span>Saturday, December 12, 2026</span>
          <span>✦</span>
          <span>Aldevco Octagon Building, Jakarta</span>
          <span>✦</span>
          <span>Forever &amp; Always</span>
          <span>✦</span>
        </div>
      </div>

      {/* Geometric Mosaic Tile Border Band */}
      <div className="bg-mosaic-tile-band h-3 w-full border-b border-accent/40" aria-hidden="true" />
    </>
  );
}
