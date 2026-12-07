import { useState } from 'react';

interface PortraitImageProps {
  src: string;
  alt: string;
  className?: string;
  ariaHidden?: boolean;
}

export function PortraitImage({ src, alt, className = '', ariaHidden = false }: PortraitImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-primary via-primary-container to-secondary flex flex-col items-center justify-center text-accent/90 p-4`}
        aria-hidden={ariaHidden || undefined}
      >
        <span className="font-display text-headline-lg-mobile select-none">P &amp; T</span>
        {!ariaHidden && alt && (
          <span className="font-body text-body-md italic text-on-primary/80 text-center mt-1 max-w-xs">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={ariaHidden ? '' : alt}
      aria-hidden={ariaHidden || undefined}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
