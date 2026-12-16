import { useRef, useState, type FormEvent } from 'react';
import { useLocalDraft } from '../data/useLocalDraft';
import { WEDDING, type WishMessage } from '../data/weddingData';

interface WishesChatSectionProps {
  wishes: WishMessage[];
  onAddWish: (name: string, message: string) => boolean | Promise<boolean>;
  syncStatus?: 'loading' | 'connected' | 'fallback';
  syncMessage?: string;
}

export function WishesChatSection({
  wishes,
  onAddWish,
  syncStatus = 'connected',
  syncMessage = '',
}: WishesChatSectionProps) {
  const [draft, setDraft] = useLocalDraft('pt_wedding_wish_draft_v1', { name: '', message: '' });
  const { name, message } = draft;
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();
    if (!trimmedName || !trimmedMsg) {
      setFeedback('Enter your name and a message to send a wish.');
      return;
    }
    setIsSubmitting(true);
    try {
      const saved = await onAddWish(trimmedName, trimmedMsg);
      setDraft({ name: '', message: '' });
      setFeedback(saved ? 'Your wish was added.' : 'Your wish is saved locally on this device.');
      feedRef.current?.scrollTo(0, 0);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section
        id="wishes"
        className="relative bg-secondary bg-mosaic-olive text-on-secondary px-page-margin md:px-gutter-xl py-section overflow-hidden"
      >
        <svg viewBox="0 0 110 110" className="pointer-events-none absolute -left-3 top-6 w-24 md:w-32 animate-sway" aria-hidden="true">
          <use href="#floral-cluster" />
        </svg>
        <svg
          viewBox="0 0 110 110"
          className="pointer-events-none absolute -right-3 bottom-6 w-24 md:w-32 animate-sway-delayed scale-x-[-1]"
          aria-hidden="true"
        >
          <use href="#floral-cluster" />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute top-1/2 -left-10 -translate-y-1/2 w-28 md:w-36 text-accent/15 animate-slow-spin"
          aria-hidden="true"
        >
          <use href="#mosaic-star-rosette" />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute top-1/2 -right-10 -translate-y-1/2 w-28 md:w-36 text-accent/15 animate-slow-spin"
          aria-hidden="true"
        >
          <use href="#mosaic-star-rosette" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-14 right-[10%] w-5 h-5 animate-twinkle"
          aria-hidden="true"
        >
          <use href="#gold-sparkle" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute bottom-12 left-[10%] w-4 h-4 animate-twinkle-delayed"
          aria-hidden="true"
        >
          <use href="#gold-sparkle" />
        </svg>

        <div className="relative z-10 max-w-3xl mx-auto w-full bg-surface text-on-surface rounded-lg overflow-hidden shadow-2xl border border-accent/30 reveal-on-scroll">
          {/* WhatsApp-style Group Chat Header */}
          <header className="bg-primary text-on-primary px-gutter-md py-gutter-sm flex items-center justify-between">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-9 h-9 rounded-full bg-surface text-primary flex items-center justify-center font-display text-title-md shrink-0">
                {WEDDING.initials}
              </div>
              <div>
                <h2 className="font-label text-label-lg text-on-primary">{WEDDING.couple} Wedding Group</h2>
                <p className="font-label text-label-sm text-on-primary/80 tabular-nums">
                  {wishes.length} wishes
                </p>
              </div>
            </div>
          </header>

          {syncStatus !== 'connected' && (
            <p role="status" className="bg-surface px-gutter-md py-gutter-xs font-label text-label-sm text-on-surface-variant">
              {syncStatus === 'loading' ? 'Loading wishes...' : syncMessage}
            </p>
          )}

          {/* Scrollable Chat Bubble Feed */}
          <div ref={feedRef} className="bg-mosaic-ivory bg-surface-variant/60 h-[440px] md:h-[500px] overflow-y-auto relative p-gutter-md">
            <div className="flex flex-col gap-gutter-sm [overflow-wrap:anywhere]">
              {wishes.map((item) =>
                item.isCouple ? (
                  <article
                    key={item.id}
                    className="self-end max-w-[85%] bg-primary text-on-primary p-gutter-sm rounded-lg rounded-tr-none shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-gutter-md mb-gutter-xs">
                      <h3 className="font-label text-label-sm text-accent">{item.sender}</h3>
                      <span className="font-label text-label-sm text-on-primary/80 tabular-nums">{item.time}</span>
                    </div>
                    <p className="font-label text-body-md text-on-primary">{item.message}</p>
                  </article>
                ) : (
                  <article
                    key={item.id}
                    className="self-start max-w-[85%] bg-surface text-on-surface p-gutter-sm rounded-lg rounded-tl-none shadow-sm border border-outline/20"
                  >
                    <div className="flex items-center justify-between gap-gutter-md mb-gutter-xs">
                      <h3
                        className={`font-label text-label-sm font-bold ${
                          item.tone === 'secondary' ? 'text-secondary' : 'text-primary'
                        }`}
                      >
                        {item.sender}
                      </h3>
                      <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                        {item.time}
                      </span>
                    </div>
                    <p className="font-label text-body-md text-on-surface">{item.message}</p>
                  </article>
                )
              )}
            </div>
          </div>

          {/* Chat Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="bg-surface border-t border-outline/30 p-gutter-sm flex flex-col sm:flex-row gap-gutter-sm items-stretch sm:items-center [&_input]:min-h-11 [&_button]:min-h-11"
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              maxLength={80}
              required
              placeholder="Your name"
              aria-label="Your name"
              className="sm:w-36 bg-surface-variant/60 text-on-surface border border-outline/30 rounded-full px-gutter-md py-gutter-xs font-label text-body-md placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
            />
            <input
              type="text"
              value={message}
              onChange={(e) => setDraft({ ...draft, message: e.target.value })}
              maxLength={500}
              required
              placeholder="Type your wishes & prayer..."
              aria-label="Your wish and prayer"
              className="min-w-0 flex-1 bg-surface-variant/60 text-on-surface border border-outline/30 rounded-full px-gutter-md py-gutter-xs font-label text-body-md placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary text-on-primary rounded-full px-gutter-lg py-gutter-xs font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span>{isSubmitting ? 'Sending...' : 'Send'}</span>
            </button>
          </form>
          <p role="status" className="bg-surface px-gutter-md pb-gutter-sm font-label text-label-sm empty:sr-only">
            {feedback}
          </p>
        </div>
      </section>

      {/* Geometric Mosaic Tile Border Band */}
      <div className="bg-mosaic-tile-band h-3 w-full border-y border-accent/40" aria-hidden="true" />
    </>
  );
}
