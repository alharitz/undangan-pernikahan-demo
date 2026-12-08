import { useState } from 'react';
import { useCopy } from '../data/useCopy';
import { WEDDING } from '../data/weddingData';

export function GiftSection() {
  const [showDetails, setShowDetails] = useState(false);
  const { status, copy } = useCopy();

  return (
    <>
      <section
        id="gift"
        className="relative bg-primary bg-mosaic-burgundy px-page-margin md:px-gutter-xl pb-section pt-gutter-md overflow-hidden"
      >
        <svg viewBox="0 0 110 110" className="pointer-events-none absolute -left-3 top-2 w-24 md:w-32 animate-sway" aria-hidden="true">
          <use href="#floral-cluster" />
        </svg>
        <svg
          viewBox="0 0 110 110"
          className="pointer-events-none absolute -right-3 bottom-2 w-24 md:w-32 animate-sway-delayed scale-x-[-1]"
          aria-hidden="true"
        >
          <use href="#floral-cluster" />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute top-4 right-8 w-20 md:w-24 text-accent/20 animate-slow-spin"
          aria-hidden="true"
        >
          <use href="#mosaic-star-rosette" />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute bottom-4 left-8 w-20 md:w-24 text-accent/20 animate-float-slow"
          aria-hidden="true"
        >
          <use href="#mosaic-star-rosette" />
        </svg>

        <div className="relative z-10 max-w-2xl mx-auto w-full reveal-on-scroll">
          <article className="bg-surface text-on-surface border-2 border-primary outline outline-2 outline-surface p-gutter-lg md:p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <header className="flex flex-col items-center gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Wedding gift
              </h2>
              <svg viewBox="0 0 240 32" className="w-40 h-5 text-primary/60" aria-hidden="true">
                <use href="#calligraphy-flourish" />
              </svg>
            </header>
            <p className="font-body text-body-lg italic text-on-surface-variant text-pretty max-w-md">
              For those of you who want to give us a token of love, please click here
            </p>
            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              aria-expanded={showDetails}
              className="font-label text-label-lg uppercase tracking-widest text-on-surface underline underline-offset-4 hover:text-primary transition-colors duration-state-change cursor-pointer"
            >
              <span>{showDetails ? 'HIDE DETAILS' : 'CLICK HERE'}</span>
            </button>

            {showDetails && (
              <div className="w-full border-t border-outline/30 pt-gutter-md flex flex-col items-center gap-gutter-sm text-center">
                <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">{WEDDING.gift.bank}</p>
                <p className="font-label text-label-lg text-on-surface tabular-nums">{WEDDING.gift.displayNumber}</p>
                <p className="font-body text-body-lg text-on-surface-variant">a.n. {WEDDING.gift.recipient}</p>
                <button
                  type="button"
                  onClick={() => void copy(WEDDING.gift.account)}
                  className="mt-gutter-xs inline-flex items-center gap-gutter-xs bg-primary text-on-primary rounded-sm px-gutter-md py-gutter-xs font-label text-label-sm hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    {status === 'copied' ? 'check' : 'content_copy'}
                  </span>
                  <span>Copy Account Number</span>
                </button>
                <p role="status" className="font-label text-label-sm empty:sr-only">
                  {status === 'copied' && 'Account number copied.'}
                  {status === 'failed' && 'Copy unavailable. Select the account number to copy it manually.'}
                </p>
              </div>
            )}
          </article>
        </div>
      </section>

      {/* Geometric Mosaic Tile Border Band */}
      <div className="bg-mosaic-tile-band h-3 w-full border-y border-accent/40" aria-hidden="true" />
    </>
  );
}
