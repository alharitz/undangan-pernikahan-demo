import { WEDDING_IMAGES } from '../data/weddingData';
import { PortraitImage } from './PortraitImage';

export function ClosingBanner() {
  return (
    <>
      <section className="relative w-full overflow-hidden max-h-[520px] border-y-2 border-accent/50">
        <PortraitImage
          src={WEDDING_IMAGES.portraitClosing}
          alt="Putri and Teddy closing portrait"
          className="w-full aspect-[4/3] md:aspect-[16/7] object-cover block"
        />
        <svg
          viewBox="0 0 60 60"
          className="pointer-events-none absolute top-gutter-md left-gutter-md w-10 h-10 opacity-75"
          aria-hidden="true"
        >
          <use href="#corner-filigree" />
        </svg>
        <svg
          viewBox="0 0 60 60"
          className="pointer-events-none absolute top-gutter-md right-gutter-md w-10 h-10 opacity-75 scale-x-[-1]"
          aria-hidden="true"
        >
          <use href="#corner-filigree" />
        </svg>
        <div className="absolute inset-0 bg-secondary/55 flex flex-col items-center justify-end text-center p-gutter-lg md:p-gutter-xl gap-gutter-sm">
          <p className="font-body text-body-lg italic text-on-secondary text-pretty max-w-xl">
            Your presence and prayers are a joy for us, for that we say thank you.
          </p>
          <p className="font-body text-body-lg italic text-on-secondary">With Love,</p>
          <p className="font-display text-display-lg-mobile md:text-display-lg text-on-secondary">Putri &amp; Teddy</p>
          <svg viewBox="0 0 240 32" className="w-40 h-5 text-accent/90" aria-hidden="true">
            <use href="#calligraphy-flourish" />
          </svg>
        </div>
      </section>

      {/* Geometric Mosaic Tile Border Band */}
      <div className="bg-mosaic-tile-band h-3 w-full border-b border-accent/40" aria-hidden="true" />
    </>
  );
}
