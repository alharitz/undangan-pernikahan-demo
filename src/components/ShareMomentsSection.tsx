import { ChangeEvent, useState } from 'react';
import { PORTRAIT_CARDS } from '../data/weddingData';
import { PortraitImage } from './PortraitImage';

interface SharedMoment {
  id: string;
  src: string;
  caption: string;
  author: string;
}

export function ShareMomentsSection() {
  const [albumOpen, setAlbumOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestPhotos, setGuestPhotos] = useState<SharedMoment[]>(() =>
    PORTRAIT_CARDS.slice(0, 2).map((c) => ({
      id: `featured-${c.id}`,
      src: c.src,
      caption: c.caption,
      author: 'Putri & Teddy',
    }))
  );

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setGuestPhotos((prev) => [
            {
              id: `${Date.now()}-${file.name}`,
              src: reader.result as string,
              caption: file.name.replace(/\.[^/.]+$/, ''),
              author: guestName.trim() || 'Wedding Guest',
            },
            ...prev,
          ]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  return (
    <>
      <section
        id="share-album"
        className="relative bg-primary bg-mosaic-burgundy text-on-primary px-page-margin md:px-gutter-xl py-section overflow-hidden"
      >
        <svg viewBox="0 0 110 110" className="pointer-events-none absolute -left-3 top-4 w-24 md:w-32 animate-sway" aria-hidden="true">
          <use href="#floral-cluster" />
        </svg>
        <svg
          viewBox="0 0 110 110"
          className="pointer-events-none absolute -right-3 bottom-4 w-24 md:w-32 animate-sway-delayed scale-x-[-1]"
          aria-hidden="true"
        >
          <use href="#floral-cluster" />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 text-accent/15 animate-slow-spin"
          aria-hidden="true"
        >
          <use href="#mosaic-star-rosette" />
        </svg>

        <div className="relative z-10 max-w-xl mx-auto w-full flex flex-col items-center text-center gap-gutter-md reveal-on-scroll">
          <div className="flex flex-col items-center gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
              Share Your Moments
            </h2>
            <svg viewBox="0 0 240 32" className="w-44 h-5 text-accent/80" aria-hidden="true">
              <use href="#calligraphy-flourish" />
            </svg>
          </div>
          <p className="font-body text-body-lg italic text-on-primary/90 text-pretty max-w-md">
            Captured a candid smile or joyful memory during our wedding? Scan the QR code or tap the link below to
            upload your photos to our shared album.
          </p>

          {/* Framed SVG QR Code Card */}
          <div className="bg-surface text-on-surface p-gutter-md rounded-md border-2 border-accent shadow-xl flex flex-col items-center gap-gutter-sm">
            <svg viewBox="0 0 120 120" className="w-36 h-36" role="img" aria-label="QR Code to upload wedding photos">
              <rect width="120" height="120" fill="#F9F7F1" />
              <rect x="10" y="10" width="28" height="28" fill="none" stroke="#4A0407" strokeWidth="4" />
              <rect x="18" y="18" width="12" height="12" fill="#4A0407" />
              <rect x="82" y="10" width="28" height="28" fill="none" stroke="#4A0407" strokeWidth="4" />
              <rect x="90" y="18" width="12" height="12" fill="#4A0407" />
              <rect x="10" y="82" width="28" height="28" fill="none" stroke="#4A0407" strokeWidth="4" />
              <rect x="18" y="90" width="12" height="12" fill="#4A0407" />
              <g fill="#1B1C19">
                <rect x="46" y="12" width="6" height="6" />
                <rect x="58" y="12" width="6" height="6" />
                <rect x="70" y="18" width="6" height="6" />
                <rect x="46" y="26" width="6" height="6" />
                <rect x="64" y="26" width="6" height="6" />
                <rect x="52" y="38" width="6" height="6" />
                <rect x="12" y="48" width="6" height="6" />
                <rect x="24" y="54" width="6" height="6" />
                <rect x="38" y="48" width="6" height="6" />
                <rect x="50" y="52" width="10" height="10" fill="#4A0407" />
                <rect x="66" y="50" width="6" height="6" />
                <rect x="82" y="48" width="6" height="6" />
                <rect x="98" y="52" width="6" height="6" />
                <rect x="16" y="66" width="6" height="6" />
                <rect x="32" y="68" width="6" height="6" />
                <rect x="48" y="70" width="6" height="6" />
                <rect x="68" y="68" width="6" height="6" />
                <rect x="88" y="66" width="6" height="6" />
                <rect x="102" y="72" width="6" height="6" />
                <rect x="48" y="84" width="6" height="6" />
                <rect x="62" y="84" width="6" height="6" />
                <rect x="78" y="84" width="6" height="6" />
                <rect x="96" y="84" width="6" height="6" />
                <rect x="54" y="98" width="6" height="6" />
                <rect x="72" y="98" width="6" height="6" />
                <rect x="88" y="98" width="6" height="6" />
                <rect x="102" y="100" width="6" height="6" />
              </g>
            </svg>
            <button
              type="button"
              onClick={() => setAlbumOpen(true)}
              className="inline-flex items-center gap-gutter-xs bg-primary text-on-primary rounded-sm px-gutter-md py-gutter-xs font-label text-label-sm hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                add_a_photo
              </span>
              <span>Upload Photos to Album</span>
            </button>
          </div>
        </div>
      </section>

      {/* Geometric Mosaic Tile Border Band */}
      <div className="bg-mosaic-tile-band h-3 w-full border-t border-accent/40" aria-hidden="true" />

      {/* Shared Wedding Album Modal */}
      {albumOpen && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/75 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shared-album-title"
        >
          <div className="bg-surface text-on-surface border-2 border-accent rounded-lg max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <header className="bg-primary text-on-primary px-gutter-md py-gutter-sm flex items-center justify-between">
              <div>
                <h3 id="shared-album-title" className="font-headline text-headline-md text-on-primary">
                  Shared Wedding Album
                </h3>
                <p className="font-label text-label-sm text-on-primary/80">
                  Putri &amp; Teddy • December 12, 2026
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAlbumOpen(false)}
                aria-label="Close shared album"
                className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="p-gutter-md overflow-y-auto flex-1 flex flex-col gap-gutter-md">
              <div className="bg-surface-variant/60 border border-accent/40 rounded-sm p-gutter-md flex flex-col sm:flex-row gap-gutter-sm items-stretch sm:items-center">
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Your name (optional)"
                  aria-label="Your name for photo credit"
                  className="sm:w-44 bg-surface text-on-surface border border-outline/40 rounded-sm px-gutter-sm py-gutter-xs font-label text-body-md focus:border-primary focus:outline-none"
                />
                <label className="inline-flex items-center justify-center gap-gutter-xs bg-primary text-on-primary rounded-sm px-gutter-md py-gutter-xs font-label text-label-sm hover:bg-primary-container transition-colors cursor-pointer">
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    upload
                  </span>
                  <span>Choose Photos from Device</span>
                  <input type="file" accept="image/*" multiple onChange={handleFileChange} className="hidden" />
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
                {guestPhotos.map((photo) => (
                  <figure
                    key={photo.id}
                    className="bg-surface border border-accent/50 rounded-sm p-gutter-xs shadow-sm flex flex-col gap-gutter-xs"
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-sm">
                      <PortraitImage src={photo.src} alt={photo.caption} className="w-full h-full object-cover" />
                    </div>
                    <figcaption className="text-left">
                      <p className="font-body text-body-md italic text-primary truncate">{photo.caption}</p>
                      <p className="font-label text-label-sm text-on-surface-variant truncate">by {photo.author}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
