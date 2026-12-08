import { useEffect, useRef, useState } from 'react';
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
import { readStored, storeLocal } from './data/localStorage';
import { INITIAL_TOAST_MESSAGES, INITIAL_WISHES, type WishMessage } from './data/weddingData';

const WISHES_STORAGE_KEY = 'pt_wedding_wishes_v1';

export default function App() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [customWishes, setCustomWishes] = useState<WishMessage[]>(() => {
    const saved = readStored<WishMessage[]>(WISHES_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  const wishes = [...customWishes, ...INITIAL_WISHES];
  const toastMessages = [
    ...customWishes.map((wish) => `${wish.sender}: ${wish.message}`),
    ...INITIAL_TOAST_MESSAGES,
  ];

  const handleAddWish = (sender: string, message: string) => {
    const newWish: WishMessage = {
      id: `custom-${Date.now()}-${customWishes.length}`,
      sender,
      time: 'Baru saja',
      message,
      tone: 'primary',
    };
    const updated = [newWish, ...customWishes];
    setCustomWishes(updated);
    return storeLocal(WISHES_STORAGE_KEY, updated);
  };

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const reveals = page.querySelectorAll('.reveal-on-scroll');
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
        { rootMargin: '0px 0px -24px' }
      );
      reveals.forEach((el) => observer?.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const resetOrnament = () => {
      if (!motion.matches) return;
      cancelAnimationFrame(frame);
      frame = 0;
      page.style.removeProperty('--ornament-turn');
    };
    const handleScroll = () => {
      if (frame || motion.matches) return;
      frame = requestAnimationFrame(() => {
        page.style.setProperty('--ornament-turn', `${Math.sin(window.scrollY / 300) * 6}deg`);
        frame = 0;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    motion.addEventListener('change', resetOrnament);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      motion.removeEventListener('change', resetOrnament);
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen w-full bg-primary relative flex flex-col overflow-x-clip">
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
        <VenueSection />
        <GiftSection />
        <StorySection />
        <PortraitDeckSection />
        <RsvpSection />
        <ClosingBanner />
        <WishesChatSection wishes={wishes} onAddWish={handleAddWish} />
        <WishToast messages={toastMessages} />
        <ShareMomentsSection />
      </main>
      <Footer />
    </div>
  );
}
