import { useCopy } from '../data/useCopy';
import { PHOTO_CREDIT } from '../data/weddingData';

export function Footer() {
  const { status, copy } = useCopy();
  const invitationUrl = new URL(window.location.href);
  invitationUrl.hash = '';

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
          onClick={() => void copy(invitationUrl.href)}
          aria-label="Copy invitation link"
          className="w-10 h-10 rounded-sm bg-on-secondary/10 text-on-secondary flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            {status === 'copied' ? 'check' : 'link'}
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
      <nav aria-label="More invitation sections" className="flex flex-wrap justify-center gap-x-gutter-lg font-label text-label-sm">
        <a className="py-gutter-sm underline underline-offset-4 hover:text-accent" href="#story">Our Story</a>
        <a className="py-gutter-sm underline underline-offset-4 hover:text-accent" href="#thank-you">Thank You</a>
        <a className="py-gutter-sm underline underline-offset-4 hover:text-accent" href="#share-album">Demo Album</a>
      </nav>
      <p className="font-label text-label-sm text-accent empty:sr-only" role="status">
        {status === 'copied' && 'Invitation link copied.'}
        {status === 'failed' && 'Copy unavailable. Use the link below to share this invitation.'}
      </p>
      {status === 'failed' && (
        <a className="max-w-full break-all font-label text-label-sm underline" href={invitationUrl.href}>
          {invitationUrl.href}
        </a>
      )}
      <details className="max-w-full font-label text-label-sm text-on-secondary/90">
        <summary className="cursor-pointer">Demo photo credits</summary>
        <p className="mt-gutter-xs">
          Photos by {PHOTO_CREDIT.author}, converted to WebP.
        </p>
        <ul className="mt-gutter-xs flex flex-wrap justify-center gap-x-gutter-sm">
          {PHOTO_CREDIT.originals.map(({ label, url }) => (
            <li key={url}><a className="underline" href={url}>{label}</a></li>
          ))}
          <li><a className="underline" href={PHOTO_CREDIT.licenseUrl}>{PHOTO_CREDIT.license}</a></li>
        </ul>
      </details>
    </footer>
  );
}
