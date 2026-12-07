import { useEffect, useMemo, useState } from 'react';
import { ClosingBanner } from './components/ClosingBanner';
import { DynamicAudioIsland } from './components/DynamicAudioIsland';
import { Footer } from './components/Footer';
import { GiftSection } from './components/GiftSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortraitDeckSection } from './components/PortraitDeckSection';
import { RsvpSection } from './components/RsvpSection';
import { ShareMomentsSection } from './components/ShareMomentsSection';
import { StorySection } from './components/StorySection';
import { SvgSprites } from './components/SvgSprites';
import { VenueSection } from './components/VenueSection';
import { WishesChatSection } from './components/WishesChatSection';
import { WishToast } from './components/WishToast';
import { INITIAL_TOAST_MESSAGES, INITIAL_WISHES, WishMessage } from './data/weddingData';

const WISHES_STORAGE_KEY = 'pt_wedding_wishes_v1';

export default function App() {
  const [scrollDeg, setScrollDeg] = useState(0);
  const [customWishes, setCustomWishes] = useState<WishMessage[]>(() => {
    try {
      const raw = localStorage.getItem(WISHES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as WishMessage[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return [];
  });

  const wishes = useMemo(() => [...customWishes, ...INITIAL_WISHES], [customWishes]);

  const toastMessages = useMemo(() => {
    const extra = customWishes.map((w) => `${w.sender}: ${w.message}`);
    return [...extra, ...INITIAL_TOAST_MESSAGES];
  }, [customWishes]);

  const handleAddWish = (sender: string, message: string) => {
    const newWish: WishMessage = {
      id: `custom-${Date.now()}`,
      sender,
      time: 'Baru saja',
      message,
      tone: 'primary',
    };
    setCustomWishes((prev) => {
      const updated = [newWish, ...prev];
      try {
        localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage error
      }
      return updated;
    });
  };

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    let observer: IntersectionObserver | null = null;

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => observer?.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const handleScroll = () => {
      const y = window.scrollY || 0;
      setScrollDeg((y * 0.03) % 12);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-primary relative flex flex-col overflow-x-hidden">
      <SvgSprites />

      {/* Floating Ambient Golden Petals */}
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-accent animate-petal-1 absolute top-12 left-[12%]">
          <path fill="currentColor" d="M12,2 C16,7 18,13 12,22 C6,13 8,7 12,2 Z" />
        </svg>
        <svg viewBox="0 0 24 24" className="w-3 h-3 text-surface animate-petal-2 absolute top-8 left-[48%]">
          <path fill="currentColor" d="M12,2 C16,7 18,13 12,22 C6,13 8,7 12,2 Z" />
        </svg>
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-accent animate-petal-3 absolute top-16 left-[84%]">
          <path fill="currentColor" d="M12,2 C16,7 18,13 12,22 C6,13 8,7 12,2 Z" />
        </svg>
      </div>

      <DynamicAudioIsland />
      <Navbar />
      <main>
        <HeroSection />
        <VenueSection scrollDeg={scrollDeg} />
        <GiftSection />
        <StorySection />
        <PortraitDeckSection />
        <RsvpSection />
        <ClosingBanner />
        <WishesChatSection wishes={wishes} onAddWish={handleAddWish} />
        <ShareMomentsSection />
      </main>
      <Footer />
      <WishToast messages={toastMessages} />
    </div>
  );
}
