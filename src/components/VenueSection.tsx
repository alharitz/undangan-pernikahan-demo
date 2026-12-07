import { WEDDING_IMAGES } from '../data/weddingData';
import { PortraitImage } from './PortraitImage';

interface VenueSectionProps {
  scrollDeg: number;
}

export function VenueSection({ scrollDeg }: VenueSectionProps) {
  return (
    <>
      <section
        id="venue"
        className="relative bg-primary bg-mosaic-burgundy text-on-primary px-page-margin md:px-gutter-xl pt-gutter-lg md:pt-section pb-section overflow-hidden"
      >
        {/* Layered Pre-Wedding Photo Background with Burgundy Scrim */}
        <PortraitImage
          src={WEDDING_IMAGES.portraitJavanese1}
          alt=""
          ariaHidden
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="pointer-events-none absolute inset-0 bg-primary/80 bg-mosaic-burgundy" aria-hidden="true" />

        {/* Rotating Gold Mandala & 8-Fold Mosaic Star Rosettes */}
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -top-8 -right-8 w-36 md:w-48 text-accent/25 animate-slow-spin"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="60" cy="60" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
          <polygon
            points="60,12 72,48 108,60 72,72 60,108 48,72 12,60 48,48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute top-1/3 -left-10 w-28 md:w-36 text-accent/20 animate-float-slow"
          aria-hidden="true"
        >
          <use href="#mosaic-star-rosette" />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute bottom-1/4 -right-10 w-28 md:w-36 text-accent/20 animate-float-slow"
          aria-hidden="true"
        >
          <use href="#mosaic-star-rosette" />
        </svg>

        {/* Swaying Corner SVG Botanical Orchids (Top-Left & Bottom-Right) */}
        <svg
          viewBox="0 0 120 140"
          style={{ transform: `rotate(${scrollDeg}deg)` }}
          className="pointer-events-none absolute -top-2 -left-2 w-24 md:w-32 text-accent/40 animate-sway"
          aria-hidden="true"
        >
          <g fill="#4F6344" fillOpacity="0.7">
            <ellipse cx="32" cy="40" rx="18" ry="6" transform="rotate(-35 32 40)" />
            <ellipse cx="52" cy="28" rx="16" ry="5" transform="rotate(20 52 28)" />
            <ellipse cx="26" cy="70" rx="14" ry="5" transform="rotate(-10 26 70)" />
          </g>
          <g transform="translate(46, 52)">
            <circle cx="0" cy="-10" r="8" fill="#7D2B28" />
            <circle cx="-9" cy="0" r="7" fill="#6B1D16" />
            <circle cx="9" cy="0" r="7" fill="#6B1D16" />
            <circle cx="0" cy="8" r="7" fill="#5F1414" />
            <circle cx="0" cy="0" r="4" fill="#D4AF37" />
          </g>
        </svg>

        <svg
          viewBox="0 0 120 140"
          style={{ transform: `rotate(${-scrollDeg}deg)` }}
          className="pointer-events-none absolute -bottom-2 -right-2 w-24 md:w-32 animate-sway-delayed"
          aria-hidden="true"
        >
          <g fill="#4F6344" fillOpacity="0.7">
            <ellipse cx="82" cy="96" rx="18" ry="6" transform="rotate(-35 82 96)" />
            <ellipse cx="64" cy="110" rx="16" ry="5" transform="rotate(25 64 110)" />
          </g>
          <g transform="translate(76, 82)">
            <circle cx="0" cy="-10" r="8" fill="#7D2B28" />
            <circle cx="-9" cy="0" r="7" fill="#6B1D16" />
            <circle cx="9" cy="0" r="7" fill="#6B1D16" />
            <circle cx="0" cy="8" r="7" fill="#5F1414" />
            <circle cx="0" cy="0" r="4" fill="#D4AF37" />
          </g>
        </svg>

        <div className="relative z-10 max-w-2xl mx-auto w-full flex flex-col items-center text-center gap-gutter-lg reveal-on-scroll">
          {/* Square Lace Doily Monogram Crest with Slow-Spinning Halo */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="absolute inset-0 w-full h-full animate-slow-spin opacity-60" aria-hidden="true">
              <circle cx="80" cy="80" r="74" fill="none" stroke="#D4AF37" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="80" cy="80" r="66" fill="none" stroke="#F9F7F1" strokeWidth="1" strokeDasharray="2 8" />
            </svg>
            <svg viewBox="0 0 140 140" className="relative w-28 h-28" aria-hidden="true">
              <g fill="#F9F7F1">
                <circle cx="24" cy="14" r="9" />
                <circle cx="42" cy="14" r="9" />
                <circle cx="60" cy="14" r="9" />
                <circle cx="80" cy="14" r="9" />
                <circle cx="98" cy="14" r="9" />
                <circle cx="116" cy="14" r="9" />
                <circle cx="24" cy="126" r="9" />
                <circle cx="42" cy="126" r="9" />
                <circle cx="60" cy="126" r="9" />
                <circle cx="80" cy="126" r="9" />
                <circle cx="98" cy="126" r="9" />
                <circle cx="116" cy="126" r="9" />
                <circle cx="14" cy="30" r="9" />
                <circle cx="14" cy="48" r="9" />
                <circle cx="14" cy="66" r="9" />
                <circle cx="14" cy="84" r="9" />
                <circle cx="14" cy="102" r="9" />
                <circle cx="14" cy="116" r="9" />
                <circle cx="126" cy="30" r="9" />
                <circle cx="126" cy="48" r="9" />
                <circle cx="126" cy="66" r="9" />
                <circle cx="126" cy="84" r="9" />
                <circle cx="126" cy="102" r="9" />
                <circle cx="126" cy="116" r="9" />
              </g>
              <rect x="20" y="20" width="100" height="100" fill="#4A0407" />
              <rect x="26" y="26" width="88" height="88" fill="#F9F7F1" stroke="#4A0407" strokeWidth="1.5" strokeDasharray="3 3" />
            </svg>
            <span className="absolute font-display text-headline-lg-mobile text-primary select-none">PT</span>
          </div>

          <svg viewBox="0 0 260 44" className="w-56 h-10 text-accent/90 -mb-gutter-sm" aria-hidden="true">
            <use href="#calligraphy-crest" />
          </svg>

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
            Wedding Day
          </h2>

          <svg viewBox="0 0 240 32" className="w-48 h-6 text-accent/80 -mt-gutter-sm" aria-hidden="true">
            <use href="#calligraphy-flourish" />
          </svg>

          <p className="font-label text-label-lg uppercase tracking-widest text-on-primary tabular-nums">
            SATURDAY, DECEMBER 12, 2026
          </p>

          <div className="flex flex-col gap-gutter-xs">
            <p className="font-body text-body-lg italic text-on-primary/90">Time :</p>
            <p className="font-body text-body-lg italic text-on-primary tabular-nums">
              Akad : 08.00 WIB - 09.30 WIB
            </p>
            <p className="font-body text-body-lg italic text-on-primary tabular-nums">
              Reception : 11.00 WIB - 13.00 WIB
            </p>
          </div>

          <div className="flex flex-col gap-gutter-xs max-w-md">
            <p className="font-body text-body-lg italic text-on-primary/90">Location :</p>
            <p className="font-body text-body-lg italic text-on-primary">Aldevco Octagon Building</p>
            <p className="font-body text-body-lg italic text-on-primary/90 text-pretty">
              Jl. Wr. Jati Barat Raya No.75, RT.12/RW.5, Kalibata, Kec. Pancoran, Kota Jakarta Selatan, DKI Jakarta 12740
            </p>
          </div>

          {/* Ornate Framed Google Maps Card Directly Below Written Address */}
          <div className="w-full max-w-xl bg-primary-container/70 border-2 border-accent/60 p-gutter-sm rounded-md shadow-xl">
            <div className="w-full rounded-sm overflow-hidden border border-surface/40 bg-surface text-on-surface relative">
              <svg
                viewBox="0 0 360 175"
                className="w-full h-48 md:h-60 block"
                preserveAspectRatio="xMidYMid slice"
                role="img"
                aria-label="Map to Aldevco Octagon Building, Jakarta Selatan"
              >
                <rect width="360" height="175" fill="#EDEBE4" />
                <polygon points="0,0 110,0 90,70 0,60" fill="#DDE5D5" />
                <polygon points="240,100 360,90 360,175 220,175" fill="#DDE5D5" />
                <path d="M135,0 Q145,55 128,110 T142,175" fill="none" stroke="#B7D7EC" strokeWidth="10" />
                <path d="M0,78 L360,48" stroke="#FFFFFF" strokeWidth="6" />
                <path d="M0,132 L260,175" stroke="#FFFFFF" strokeWidth="5" />
                <path d="M235,0 L215,175" stroke="#FFFFFF" strokeWidth="6" />
                <path d="M180,0 L172,175" stroke="#F8D88C" strokeWidth="9" />
                <path d="M180,0 L172,175" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 4" />
                <text x="28" y="72" fill="#5F5F5A" fontSize="10" fontFamily="PT Sans, sans-serif">
                  Jl. Timbul
                </text>
                <text x="18" y="148" fill="#5F5F5A" fontSize="10" fontFamily="PT Sans, sans-serif">
                  Jl. Pejaten
                </text>
                <text x="236" y="102" fill="#474743" fontSize="10" fontWeight="700" fontFamily="PT Sans, sans-serif">
                  Kalibata
                </text>
                <g transform="translate(176, 86)">
                  <ellipse cx="0" cy="2" rx="8" ry="3" fill="#1B1C19" fillOpacity="0.22" />
                  <path
                    d="M0,0 C-10,-14 -14,-21 -14,-28 A14,14 0 1,1 14,-28 C14,-21 10,-14 0,0 Z"
                    fill="#C62828"
                  />
                  <circle cx="0" cy="-28" r="5" fill="#FFFFFF" />
                </g>
              </svg>
              <a
                href="https://maps.google.com/?q=Aldevco+Octagon+Building+Jakarta"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-gutter-sm right-gutter-sm inline-flex items-center gap-gutter-xs bg-primary text-on-primary border border-accent/60 rounded-sm px-gutter-md py-gutter-xs font-label text-label-sm hover:bg-primary-container transition-colors duration-state-change shadow-md"
              >
                <span>Open Google Maps</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Ornate Calligraphic & Mosaic Divider */}
      <div className="bg-primary py-gutter-sm flex flex-col items-center gap-gutter-xs" aria-hidden="true">
        <div className="bg-mosaic-tile-band h-2 w-full opacity-80" />
        <svg viewBox="0 0 240 32" className="w-60 h-8 text-accent/80">
          <use href="#calligraphy-flourish" />
        </svg>
      </div>
    </>
  );
}
