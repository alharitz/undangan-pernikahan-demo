import { useEffect, useState } from 'react';

interface WishToastProps {
  messages: string[];
}

export function WishToast({ messages }: WishToastProps) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (messages.length === 0) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [messages.length]);

  const currentText = messages[idx % messages.length] || '';

  return (
    <div
      className="pointer-events-none mx-page-margin my-gutter-sm flex w-fit max-w-[260px] items-center gap-gutter-sm rounded-md border border-primary/25 bg-surface p-gutter-sm text-on-surface shadow-lg md:fixed md:bottom-gutter-md md:right-gutter-md md:z-30 md:m-0 motion-reduce:hidden"
      aria-hidden="true"
    >
      <span className="material-symbols-outlined text-primary text-headline-md shrink-0" aria-hidden="true">
        favorite
      </span>
      <p className="font-label text-label-sm text-on-surface truncate">{currentText}</p>
    </div>
  );
}
