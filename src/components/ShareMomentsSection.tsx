import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { PHOTO_CREDIT, PORTRAIT_CARDS, WEDDING } from '../data/weddingData';
import { useLocalDraft } from '../data/useLocalDraft';
import { PortraitImage } from './PortraitImage';

interface SharedMoment {
  id: string;
  src: string;
  caption: string;
  author: string;
}

export function ShareMomentsSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const addedPhotos = useRef<SharedMoment[]>([]);
  const [guestName, setGuestName] = useLocalDraft('pt_wedding_album_name_v1', '');
  const [feedback, setFeedback] = useState('');
  const [qrImage, setQrImage] = useState('');
  const [guestPhotos, setGuestPhotos] = useState<SharedMoment[]>(() =>
    PORTRAIT_CARDS.slice(0, 2).map((c) => ({
      id: `featured-${c.id}`,
      src: c.src,
      caption: c.caption,
      author: PHOTO_CREDIT.author,
    }))
  );

  useEffect(() => {
    const albumUrl = new URL('#share-album', window.location.href);
    let active = true;
    void import('qrcode')
      .then(({ toDataURL }) => toDataURL(albumUrl.href, {
        width: 192,
        color: { dark: '#4A0407', light: '#F9F7F1' },
      }))
      .then((image) => { if (active) setQrImage(image); })
      .catch(() => { /* The album button remains available. */ });

    return () => {
      active = false;
      addedPhotos.current.forEach((photo) => URL.revokeObjectURL(photo.src));
      addedPhotos.current = [];
    };
  }, []);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    const author = guestName.trim() || 'Wedding Guest';
    const candidates = await Promise.all(files.map(async (file) => {
      if (!file.type.startsWith('image/')) return null;
      const src = URL.createObjectURL(file);
      const preview = new Image();
      preview.src = src;
      try {
        await preview.decode();
      } catch {
        URL.revokeObjectURL(src);
        return null;
      }
      return { id: src, src, caption: file.name.replace(/\.[^/.]+$/, ''), author };
    }));
    const photos = candidates.filter((photo) => photo !== null);
    addedPhotos.current.push(...photos);
    setGuestPhotos((current) => [...photos, ...current]);
    const count = photos.length;
    const skipped = files.length - count;
    setFeedback([
      count ? `${count} photo${count === 1 ? '' : 's'} added for this visit.` : '',
      skipped ? `${skipped} file${skipped === 1 ? '' : 's'} could not be opened as photos.` : '',
    ].filter(Boolean).join(' '));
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
            {qrImage && 'Scan the QR code for the album link. '}
            Choose photos to preview them in the demo album.
          </p>

          {/* Framed album link */}
          <div className="bg-surface text-on-surface p-gutter-md rounded-md border-2 border-accent shadow-xl flex flex-col items-center gap-gutter-sm">
            {qrImage && <img src={qrImage} width={144} height={144} alt="QR code for the wedding album section" />}
            <button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              className="inline-flex min-h-11 items-center gap-gutter-xs bg-primary text-on-primary rounded-sm px-gutter-md py-gutter-xs font-label text-label-sm hover:bg-primary-container transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                add_a_photo
              </span>
              <span>Open Demo Album</span>
            </button>
          </div>
        </div>
      </section>

      {/* Geometric Mosaic Tile Border Band */}
      <div className="bg-mosaic-tile-band h-3 w-full border-t border-accent/40" aria-hidden="true" />

      {/* Shared Wedding Album Modal */}
      <dialog
        ref={dialogRef}
        className="album-dialog m-auto w-[calc(100%_-_2rem)] max-w-2xl overflow-visible bg-transparent"
        aria-labelledby="shared-album-title"
      >
        <div className="bg-surface text-on-surface border-2 border-accent rounded-lg w-full max-h-[85dvh] flex flex-col shadow-2xl overflow-hidden">
          <header className="bg-primary text-on-primary px-gutter-md py-gutter-sm flex items-center justify-between">
            <div>
              <h3 id="shared-album-title" className="font-headline text-headline-md text-on-primary">
                Shared Wedding Album
              </h3>
              <p className="font-label text-label-sm text-on-primary/80">
                {WEDDING.couple} · {WEDDING.date}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              autoFocus
              aria-label="Close shared album"
              className="w-11 h-11 shrink-0 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer"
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
              <button type="button" onClick={() => fileInputRef.current?.click()} className="inline-flex min-h-11 items-center justify-center gap-gutter-xs bg-primary text-on-primary rounded-sm px-gutter-md py-gutter-xs font-label text-label-sm hover:bg-primary-container transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  upload
                </span>
                <span>Choose Photos from Device</span>
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={(event) => void handleFileChange(event)} hidden />
            </div>
            <p role="status" className="font-label text-label-sm empty:sr-only">{feedback}</p>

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
      </dialog>
    </>
  );
}
