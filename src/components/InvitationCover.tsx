import { useEffect } from 'react';
import { WEDDING } from '../data/weddingData';

interface InvitationCoverProps {
  isOpening: boolean;
  onOpen: () => void;
  onOpened: () => void;
}

export function InvitationCover({ isOpening, onOpen, onOpened }: InvitationCoverProps) {
  const guestName = new URLSearchParams(window.location.search).get('dear')?.trim() || 'Tamu Undangan';

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <main
      className={`invitation-cover ${isOpening ? 'invitation-cover--opening' : ''}`}
      aria-labelledby="cover-couple-name"
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget) onOpened();
      }}
    >
      <div className="invitation-cover__curtain invitation-cover__curtain--left" aria-hidden="true" />
      <div className="invitation-cover__curtain invitation-cover__curtain--right" aria-hidden="true" />

      <div className="invitation-cover__content">
        <div className="invitation-cover__card">
          <svg className="invitation-cover__flowers invitation-cover__flowers--top" viewBox="0 0 90 90" aria-hidden="true">
            <use href="#floral-cluster" />
          </svg>
          <svg className="invitation-cover__flowers invitation-cover__flowers--bottom" viewBox="0 0 90 90" aria-hidden="true">
            <use href="#floral-cluster" />
          </svg>
          <p className="invitation-cover__eyebrow">The wedding of</p>
          <h1 id="cover-couple-name">{WEDDING.couple}</h1>
          <p className="invitation-cover__eyebrow">{WEDDING.date}</p>
          <div className="invitation-cover__envelope" aria-hidden="true">
            <span className="invitation-cover__envelope-letter">♥</span>
            <span className="invitation-cover__envelope-flap" />
            <span className="invitation-cover__envelope-seal">{WEDDING.initials}</span>
          </div>
          <p className="invitation-cover__guest-label">Dear</p>
          <p className="invitation-cover__guest"><bdi>{guestName}</bdi></p>
          <button type="button" className="invitation-cover__button" onClick={onOpen} disabled={isOpening}>
            <span>Open Invitation</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </main>
  );
}
