import { useEffect, useRef, useState } from 'react';

export function DynamicAudioIsland() {
  const [isPlaying, setIsPlaying] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);

  const stopAmbientChimes = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const playNote = (ctx: AudioContext, freq: number) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.025, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.65);
  };

  const startAmbientChimes = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      stopAmbientChimes();
      // Gentle warm major-9th arpeggio notes
      const notes = [261.63, 329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 329.63];
      playNote(ctx, notes[noteIdxRef.current % notes.length]);
      noteIdxRef.current += 1;
      intervalRef.current = window.setInterval(() => {
        if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
          playNote(audioCtxRef.current, notes[noteIdxRef.current % notes.length]);
          noteIdxRef.current += 1;
        }
      }, 900);
    } catch {
      // Ignore Web Audio restrictions silently
    }
  };

  useEffect(() => {
    return () => {
      stopAmbientChimes();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const handleToggle = () => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        startAmbientChimes();
      } else {
        stopAmbientChimes();
      }
      return next;
    });
  };

  return (
    <aside
      aria-label="Wedding soundtrack player"
      className="fixed top-gutter-sm left-1/2 -translate-x-1/2 z-50 w-max max-w-[92vw]"
    >
      <div className="bg-on-surface text-surface border border-accent/40 rounded-full px-gutter-md py-gutter-xs flex items-center gap-gutter-sm shadow-xl">
        <div
          className={`w-7 h-7 rounded-full bg-primary-container border border-accent/60 flex items-center justify-center shrink-0 animate-vinyl-spin ${
            !isPlaying ? 'paused-anim' : ''
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="none" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="1" />
            <circle cx="12" cy="12" r="3" fill="#F9F7F1" />
          </svg>
        </div>

        <div className="flex flex-col leading-none pr-gutter-xs">
          <span className="font-label text-label-sm text-surface truncate max-w-[160px] sm:max-w-xs">
            Kisah Sempurna — Mahalini
          </span>
        </div>

        <div className="flex items-end gap-gutter-xs h-3.5 px-gutter-xs" aria-hidden="true">
          <span className={`eq-bar w-1 h-full bg-accent rounded-full ${!isPlaying ? 'paused-anim' : ''}`} />
          <span
            className={`eq-bar eq-bar-2 w-1 h-full bg-accent rounded-full ${!isPlaying ? 'paused-anim' : ''}`}
          />
          <span
            className={`eq-bar eq-bar-3 w-1 h-full bg-accent rounded-full ${!isPlaying ? 'paused-anim' : ''}`}
          />
        </div>

        <button
          type="button"
          onClick={handleToggle}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-colors duration-state-change shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            {isPlaying ? 'pause' : 'play_arrow'}
          </span>
        </button>
      </div>
    </aside>
  );
}
