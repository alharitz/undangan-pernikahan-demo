import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';

const NOTES = [261.63, 329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 329.63];

export interface AudioIslandHandle {
  play: () => void;
}

export function DynamicAudioIsland({ ref }: { ref?: Ref<AudioIslandHandle> }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [busy, setBusy] = useState(false);
  const [audioError, setAudioError] = useState(false);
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

  const startAmbientChimes = async () => {
    const AudioCtx = window.AudioContext;
    if (!AudioCtx) throw new Error('Web Audio unavailable');
    const previous = audioCtxRef.current;
    const ctx = previous && previous.state !== 'closed' ? previous : new AudioCtx();
    audioCtxRef.current = ctx;
    await ctx.resume();
    if (audioCtxRef.current !== ctx) return;
    if (ctx.state !== 'running') throw new Error('Web Audio did not resume');

    const tick = () => {
      if (ctx.state !== 'running') return;
      playNote(ctx, NOTES[noteIdxRef.current % NOTES.length]);
      noteIdxRef.current += 1;
    };
    tick();
    intervalRef.current = window.setInterval(tick, 1800);
  };

  useEffect(() => {
    return () => {
      stopAmbientChimes();
      const ctx = audioCtxRef.current;
      audioCtxRef.current = null;
      if (ctx) void ctx.close().catch(() => {});
    };
  }, []);

  const setPlayback = async (shouldPlay: boolean) => {
    if (busy || shouldPlay === isPlaying) return;
    setBusy(true);
    setAudioError(false);
    try {
      if (shouldPlay) {
        await startAmbientChimes();
      } else {
        await audioCtxRef.current?.suspend();
        stopAmbientChimes();
      }
      setIsPlaying(shouldPlay);
    } catch {
      setAudioError(true);
    } finally {
      setBusy(false);
    }
  };

  useImperativeHandle(ref, () => ({ play: () => void setPlayback(true) }));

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
            {audioError ? 'Audio unavailable' : 'Wedding Chimes'}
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
          onClick={() => void setPlayback(!isPlaying)}
          disabled={busy}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-colors duration-state-change shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            {isPlaying ? 'pause' : 'play_arrow'}
          </span>
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {audioError ? 'Audio unavailable' : isPlaying ? 'Wedding soundtrack playing' : 'Wedding soundtrack paused'}
        </span>
      </div>
    </aside>
  );
}
