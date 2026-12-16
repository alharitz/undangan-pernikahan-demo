import { useState, type FormEvent } from 'react';
import { readStored, storeLocal } from '../data/localStorage';
import { supabase } from '../data/supabase';
import { readRsvpInput } from '../data/rsvps';
import { useLocalDraft } from '../data/useLocalDraft';
import { WEDDING } from '../data/weddingData';

interface SavedRsvp {
  name: string;
  guests: number;
  attendance: 'yes' | 'no';
}

const RSVP_STORAGE_KEY = 'pt_wedding_rsvp_v1';
const RSVP_DRAFT_KEY = 'pt_wedding_rsvp_draft_v1';

export function RsvpSection() {
  const [submitted, setSubmitted] = useState(() => readStored<SavedRsvp | null>(RSVP_STORAGE_KEY, null));
  const [draft, setDraft] = useLocalDraft(RSVP_DRAFT_KEY, {
    name: submitted?.name ?? '',
    guests: String(submitted?.guests || 1),
    attendance: submitted?.attendance ?? 'yes',
  });
  const { name, guests, attendance } = draft;
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    const parsed = readRsvpInput(name, guests, attendance);
    if ('error' in parsed) {
      setFeedback(parsed.error ?? 'Enter valid RSVP details.');
      return;
    }
    const payload: SavedRsvp = {
      name: parsed.values.name,
      guests: parsed.values.guest_count,
      attendance: parsed.values.attendance,
    };

    setIsSubmitting(true);
    setSubmitted(null);
    try {
      if (!supabase) {
        throw new Error('Supabase is not configured');
      }

      const { error } = await supabase.from('rsvps').insert({
        name: payload.name,
        guest_count: payload.guests,
        attendance: payload.attendance,
      });
      if (error) throw error;

      setSubmitted(payload);
      setFeedback('Thank you. Your RSVP has been sent.');
      storeLocal(RSVP_STORAGE_KEY, payload);
    } catch {
      setFeedback(storeLocal(RSVP_DRAFT_KEY, {
        name: payload.name,
        guests,
        attendance: payload.attendance,
      })
        ? 'We could not reach the RSVP service. Your response is saved as a local draft.'
        : 'We could not reach the RSVP service. Keep this page open and try again.');
    } finally {
      setIsSubmitting(false);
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
          Please confirm your attendance before {WEDDING.rsvpDeadline}.
        </p>

        <form
          onSubmit={handleSubmit}
          className="w-full bg-tertiary text-on-tertiary p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md shadow-lg border-2 border-accent/40 [&_input:not([type=radio])]:min-h-11 [&_button]:min-h-11"
        >
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-title text-title-md text-on-tertiary">Name</span>
            <input
              type="text"
              name="name"
              required
              maxLength={120}
              value={name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="Your full name"
              className="w-full bg-surface text-on-surface border border-outline/40 rounded-none px-gutter-sm py-gutter-sm font-label text-body-md placeholder:text-outline focus:border-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-title text-title-md text-on-tertiary">Number of Guests</span>
            <input
              type="number"
              name="guests"
              min={1}
              max={5}
              value={guests}
              onChange={(e) => setDraft({ ...draft, guests: e.target.value })}
              required={attendance === 'yes'}
              disabled={attendance === 'no'}
              className="w-full bg-surface text-on-surface border border-outline/40 rounded-none px-gutter-sm py-gutter-sm font-label text-body-md tabular-nums focus:border-primary focus:outline-none disabled:opacity-60"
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
                onChange={() => setDraft({ ...draft, attendance: 'yes' })}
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
                onChange={() => setDraft({ ...draft, attendance: 'no' })}
                className="accent-primary w-4 h-4"
              />
              <span className="font-title text-body-lg text-on-tertiary">Sorry, I cannot attend</span>
            </label>
          </fieldset>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-secondary text-on-secondary rounded-sm px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-primary transition-colors duration-state-change cursor-pointer"
          >
            <span>{isSubmitting ? 'Sending...' : 'Send RSVP'}</span>
          </button>

          <div className="font-label text-label-sm text-on-tertiary text-center empty:sr-only" role="status">
            {submitted && (
              <p>
                Thank you, {submitted.name}!{' '}
                {submitted.attendance === 'yes'
                  ? `RSVP confirmed for ${submitted.guests} guest${submitted.guests === 1 ? '' : 's'}.`
                  : 'We will miss you!'}
              </p>
            )}
            {feedback && <p>{feedback}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
