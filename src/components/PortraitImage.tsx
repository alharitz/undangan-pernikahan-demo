import { useState } from 'react';
import { WEDDING } from '../data/weddingData';

interface PortraitImageProps {
  src: string;
  alt: string;
  className?: string;
  ariaHidden?: boolean;
  priority?: boolean;
}

export function PortraitImage({ src, alt, className = '', ariaHidden = false, priority = false }: PortraitImageProps) {
  const [failedSource, setFailedSource] = useState('');

  if (failedSource === src) {
    return (
      <div
        className={`${className} bg-mosaic-burgundy bg-primary grid place-items-center text-accent/80`}
        aria-hidden={ariaHidden || undefined}
        role={ariaHidden ? undefined : 'img'}
        aria-label={ariaHidden ? undefined : 'Photo unavailable'}
      >
        {!ariaHidden && <span aria-hidden="true" className="font-display text-headline-lg-mobile select-none">{WEDDING.initials}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={ariaHidden ? '' : alt}
      aria-hidden={ariaHidden || undefined}
      referrerPolicy="no-referrer"
      onError={() => setFailedSource(src)}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={className}
    />
  );
}
