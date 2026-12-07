import { useState } from 'react';

export function Footer() {
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2500);
    }
  };

  return (
    <footer className="bg-secondary text-on-secondary px-page-margin pb-section pt-gutter-md flex flex-col items-center text-center gap-gutter-md">
      <svg viewBox="0 0 240 32" className="w-40 h-5 text-accent/80" aria-hidden="true">
        <use href="#calligraphy-flourish" />
      </svg>
      <p className="font-body text-body-lg italic text-on-secondary/80">Design + Invitation by :</p>
      <p className="font-display text-headline-lg-mobile text-on-secondary">Velvet &amp; Lace</p>
      <div className="flex items-center gap-gutter-sm">
        <a
          href="#portraits"
          aria-label="View portrait gallery"
          className="w-10 h-10 rounded-sm bg-on-secondary/10 text-on-secondary flex items-center justify-center hover:bg-primary transition-colors"
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            photo_camera
          </span>
        </a>
        <button
          type="button"
          onClick={handleCopyLink}
          aria-label="Copy invitation link"
          className="w-10 h-10 rounded-sm bg-on-secondary/10 text-on-secondary flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            {linkCopied ? 'check' : 'link'}
          </span>
        </button>
        <a
          href="#wishes"
          aria-label="Go to wedding wishes chat"
          className="w-10 h-10 rounded-sm bg-on-secondary/10 text-on-secondary flex items-center justify-center hover:bg-primary transition-colors"
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            chat
          </span>
        </a>
      </div>
      {linkCopied && (
        <p className="font-label text-label-sm text-accent" role="status">
          Invitation link copied to clipboard
        </p>
      )}
    </footer>
  );
}
