import { STORY_MILESTONES } from '../data/weddingData';

export function StorySection() {
  return (
    <>
      <section
        id="story"
        className="relative bg-surface bg-mosaic-ivory text-on-surface px-page-margin md:px-gutter-xl py-section overflow-hidden"
      >
        <svg
          viewBox="0 0 110 110"
          className="pointer-events-none absolute -top-2 -left-2 w-24 md:w-32 opacity-30 animate-sway-delayed scale-x-[-1]"
          aria-hidden="true"
        >
          <use href="#floral-cluster" />
        </svg>
        <svg
          viewBox="0 0 110 110"
          className="pointer-events-none absolute -top-2 -right-2 w-24 md:w-32 opacity-30 animate-sway"
          aria-hidden="true"
        >
          <use href="#floral-cluster" />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute top-1/2 -left-10 -translate-y-1/2 w-28 md:w-36 text-primary/10 animate-slow-spin"
          aria-hidden="true"
        >
          <use href="#mosaic-star-rosette" />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute top-1/2 -right-10 -translate-y-1/2 w-28 md:w-36 text-primary/10 animate-slow-spin"
          aria-hidden="true"
        >
          <use href="#mosaic-star-rosette" />
        </svg>
        <svg
          viewBox="0 0 60 60"
          className="pointer-events-none absolute bottom-4 left-4 w-10 h-10 opacity-50 -scale-y-100"
          aria-hidden="true"
        >
          <use href="#corner-filigree" />
        </svg>
        <svg
          viewBox="0 0 60 60"
          className="pointer-events-none absolute bottom-4 right-4 w-10 h-10 opacity-50 scale-[-1]"
          aria-hidden="true"
        >
          <use href="#corner-filigree" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-10 left-[12%] w-5 h-5 animate-twinkle"
          aria-hidden="true"
        >
          <use href="#gold-sparkle" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute bottom-10 right-[14%] w-4 h-4 animate-twinkle-delayed"
          aria-hidden="true"
        >
          <use href="#gold-sparkle" />
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center text-center gap-gutter-lg reveal-on-scroll">
          <div className="flex flex-col items-center gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">Our Story</h2>
            <svg viewBox="0 0 240 32" className="w-44 h-5 text-primary/65" aria-hidden="true">
              <use href="#calligraphy-flourish" />
            </svg>
          </div>
          <p className="font-body text-body-lg italic text-on-surface-variant max-w-2xl text-pretty">
            &ldquo;Two paths that crossed by chance, grew through laughter and prayer, and now unite in a lifelong
            promise.&rdquo;
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md w-full text-left">
            {STORY_MILESTONES.map((milestone) => (
              <article
                key={milestone.kicker}
                className="bg-surface border border-accent/50 p-gutter-md rounded-sm shadow-sm flex flex-col gap-gutter-xs"
              >
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                  {milestone.kicker}
                </span>
                <h3 className="font-title text-title-md text-on-surface">{milestone.title}</h3>
                <p className="font-label text-body-md text-on-surface-variant">{milestone.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Geometric Mosaic Tile Border Band */}
      <div className="bg-mosaic-tile-band h-3 w-full border-y border-accent/40" aria-hidden="true" />
    </>
  );
}
