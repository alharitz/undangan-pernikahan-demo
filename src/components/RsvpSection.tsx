import { FormEvent, useEffect, useState } from 'react';

interface SavedRsvp {
  name: string;
  guests: number;
  attendance: 'yes' | 'no';
}

const RSVP_STORAGE_KEY = 'pt_wedding_rsvp_v1';

export function RsvpSection() {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState(1);
  const [attendance, setAttendance] = useState<'yes' | 'no'>('yes');
  const [submitted, setSubmitted] = useState<SavedRsvp | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(RSVP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedRsvp;
        if (parsed.name) {
          setName(parsed.name);
          setGuests(parsed.guests || 1);
          setAttendance(parsed.attendance || 'yes');
          setSubmitted(parsed);
        }
      }
    } catch {
      // Ignore storage read error
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    const payload: SavedRsvp = {
      name: trimmed,
      guests: attendance === 'yes' ? Math.min(5, Math.max(1, guests)) : 0,
      attendance,
    };
    setSubmitted(payload);
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write error
    }
  };

  return (
    <section
      id="rsvp"
      className="relative bg-surface bg-mosaic-ivory text-on-surface px-page-margin md:px-gutter-xl py-section overflow-hidden"
    >
      {/* Swaying Corner Botanical Accents, Mosaic Rosettes & Floating Stars */}
      <svg
        viewBox="0 0 110 110"
        className="pointer-events-none absolute -top-2 -left-2 w-24 md:w-32 opacity-30 animate-sway"
        aria-hidden="true"
      >
        <use href="#floral-cluster" />
      </svg>
      <svg
        viewBox="0 0 110 110"
        className="pointer-events-none absolute top-4 right-4 w-20 md:w-28 opacity-25 animate-sway-delayed scale-x-[-1]"
        aria-hidden="true"
      >
        <use href="#floral-cluster" />
      </svg>
      <svg
        viewBox="0 0 120 120"
        className="pointer-events-none absolute bottom-4 left-4 w-24 md:w-32 text-primary/15 animate-float-slow"
        aria-hidden="true"
      >
        <use href="#mosaic-star-rosette" />
      </svg>
      <svg
        viewBox="0 0 120 120"
        className="pointer-events-none absolute top-1/2 -right-8 w-24 md:w-32 text-primary/15 animate-slow-spin"
        aria-hidden="true"
      >
        <use href="#mosaic-star-rosette" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="pointer-events-none absolute bottom-10 right-[12%] w-5 h-5 animate-twinkle"
        aria-hidden="true"
      >
        <use href="#gold-sparkle" />
      </svg>

      <div className="relative z-10 max-w-xl mx-auto w-full flex flex-col items-center reveal-on-scroll">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-center mb-gutter-xs">
          RSVP
        </h2>
        <svg viewBox="0 0 240 32" className="w-40 h-5 text-primary/65 mb-gutter-sm" aria-hidden="true">
          <use href="#calligraphy-flourish" />
        </svg>
        <p className="font-body text-body-lg italic text-on-surface-variant text-center text-pretty max-w-md mb-gutter-lg">
          Please kindly register your attendance before December 10, 2026
        </p>

        <form
          onSubmit={handleSubmit}
          className="w-full bg-tertiary text-on-tertiary p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md shadow-lg border-2 border-accent/40"
        >
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-title text-title-md text-on-tertiary">Name</span>
            <input
              type="text"
              name="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full bg-surface text-on-surface border border-outline/40 rounded-none px-gutter-sm py-gutter-sm font-label text-body-md placeholder:text-outline focus:border-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-title text-title-md text-on-tertiary">Number of Guest</span>
            <input
              type="number"
              name="guests"
              min={1}
              max={5}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full bg-surface text-on-surface border border-outline/40 rounded-none px-gutter-sm py-gutter-sm font-label text-body-md tabular-nums focus:border-primary focus:outline-none"
            />
          </label>

          <fieldset className="flex flex-col gap-gutter-xs">
            <legend className="font-title text-title-md text-on-tertiary mb-gutter-xs">
              Attendance confirmation
            </legend>
            <label className="flex items-center gap-gutter-sm cursor-pointer">
              <input
                type="radio"
                name="attendance"
                value="yes"
                checked={attendance === 'yes'}
                onChange={() => setAttendance('yes')}
                className="accent-primary w-4 h-4"
              />
              <span className="font-title text-body-lg text-on-tertiary">Yes, I will attend</span>
            </label>
            <label className="flex items-center gap-gutter-sm cursor-pointer">
              <input
                type="radio"
                name="attendance"
                value="no"
                checked={attendance === 'no'}
                onChange={() => setAttendance('no')}
                className="accent-primary w-4 h-4"
              />
              <span className="font-title text-body-lg text-on-tertiary">Sorry, I cannot attend</span>
            </label>
          </fieldset>

          <button
            type="submit"
            className="w-full bg-secondary text-on-secondary rounded-sm px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-primary transition-colors duration-state-change cursor-pointer"
          >
            <span>Send RSVP</span>
          </button>

          {submitted && (
            <p className="font-label text-label-sm text-on-tertiary text-center" role="status">
              Thank you, {submitted.name}!{' '}
              {submitted.attendance === 'yes'
                ? `Your attendance for ${submitted.guests} guest${submitted.guests > 1 ? 's' : ''} has been recorded.`
                : 'Your response has been recorded. We will miss you!'}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
