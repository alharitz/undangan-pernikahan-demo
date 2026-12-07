import { FormEvent, useState } from 'react';
import { WishMessage } from '../data/weddingData';

interface WishesChatSectionProps {
  wishes: WishMessage[];
  onAddWish: (name: string, message: string) => void;
}

export function WishesChatSection({ wishes, onAddWish }: WishesChatSectionProps) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();
    if (!trimmedName || !trimmedMsg) return;
    onAddWish(trimmedName, trimmedMsg);
    setName('');
    setMessage('');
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
                PT
              </div>
              <div>
                <h2 className="font-label text-label-lg text-on-primary">Putri &amp; Teddy Wedding Group</h2>
                <p className="font-label text-label-sm text-on-primary/80 tabular-nums">
                  {wishes.length + 4} guests online
                </p>
              </div>
            </div>
            <span className="font-label text-label-sm bg-primary-container text-on-primary-container px-gutter-sm py-gutter-xs rounded-full whitespace-nowrap shrink-0">
              Live Chat
            </span>
          </header>

          {/* Scrollable Chat Bubble Feed */}
          <div className="bg-mosaic-ivory bg-surface-variant/60 h-[440px] md:h-[500px] overflow-y-auto relative p-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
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
            className="bg-surface border-t border-outline/30 p-gutter-sm flex flex-col sm:flex-row gap-gutter-sm items-stretch sm:items-center"
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Your name"
              aria-label="Your name"
              className="sm:w-36 bg-surface-variant/60 text-on-surface border border-outline/30 rounded-full px-gutter-md py-gutter-xs font-label text-body-md placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
            />
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Type your wishes & prayer..."
              aria-label="Your wish and prayer"
              className="flex-1 bg-surface-variant/60 text-on-surface border border-outline/30 rounded-full px-gutter-md py-gutter-xs font-label text-body-md placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="bg-primary text-on-primary rounded-full px-gutter-lg py-gutter-xs font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span>Send</span>
            </button>
          </form>
        </div>
      </section>

      {/* Geometric Mosaic Tile Border Band */}
      <div className="bg-mosaic-tile-band h-3 w-full border-y border-accent/40" aria-hidden="true" />
    </>
  );
}
