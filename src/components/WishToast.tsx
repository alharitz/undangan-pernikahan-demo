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
      className="fixed bottom-gutter-md right-gutter-md z-40 max-w-[260px] bg-surface text-on-surface border border-primary/25 rounded-md p-gutter-sm shadow-lg flex items-center gap-gutter-sm"
      role="status"
      aria-live="polite"
    >
      <span className="material-symbols-outlined text-primary text-headline-md shrink-0" aria-hidden="true">
        favorite
      </span>
      <p className="font-label text-label-sm text-on-surface truncate">{currentText}</p>
    </div>
  );
}
