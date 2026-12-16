import { useEffect, useRef, useState } from 'react';
import { AdminPage } from './components/AdminPage';
import { ClosingBanner } from './components/ClosingBanner';
import { DynamicAudioIsland, type AudioIslandHandle } from './components/DynamicAudioIsland';
import { InvitationCover } from './components/InvitationCover';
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
import { supabase, toWishMessage, type SupabaseWishRow } from './data/supabase';
import { INITIAL_TOAST_MESSAGES, INITIAL_WISHES, type WishMessage } from './data/weddingData';

const WISHES_STORAGE_KEY = 'pt_wedding_wishes_v1';

type WishSyncStatus = 'loading' | 'connected' | 'fallback';

function mergeUniqueWishes(incoming: WishMessage[], existing: WishMessage[]) {
  const seen = new Set<string>();
  return [...incoming, ...existing].filter((wish) => {
    if (seen.has(wish.id)) return false;
    seen.add(wish.id);
    return true;
  });
}

export default function App() {
  if (window.location.pathname.replace(/\/$/, '') === '/admin') {
    return <AdminPage />;
  }
  return <InvitationApp />;
}

function InvitationApp() {
  const pageRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const audioRef = useRef<AudioIslandHandle>(null);
  const [stage, setStage] = useState<'cover' | 'opening' | 'invitation'>('cover');
  const invitationMounted = stage !== 'cover';
  const [customWishes, setCustomWishes] = useState<WishMessage[]>(() => {
    const saved = readStored<WishMessage[]>(WISHES_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [wishSyncStatus, setWishSyncStatus] = useState<WishSyncStatus>('loading');
  const [wishSyncMessage, setWishSyncMessage] = useState('');

  const wishes = [...customWishes, ...INITIAL_WISHES];
  const toastMessages = [
    ...customWishes.map((wish) => `${wish.sender}: ${wish.message}`),
    ...INITIAL_TOAST_MESSAGES,
  ];

  const openInvitation = () => {
    if (stage !== 'cover') return;
    audioRef.current?.play();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setStage(reducedMotion ? 'invitation' : 'opening');
  };

  const appendWish = (wish: WishMessage) => {
    setCustomWishes((current) => {
      const updated = mergeUniqueWishes([wish], current);
      storeLocal(WISHES_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleAddWish = async (sender: string, message: string) => {
    const fallbackWish = (): WishMessage => ({
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      sender,
      time: 'Baru saja',
      message,
      tone: 'primary',
    });

    if (!supabase) {
      appendWish(fallbackWish());
      setWishSyncStatus('fallback');
      setWishSyncMessage('Supabase belum dikonfigurasi. Ucapan disimpan di perangkat ini.');
      return false;
    }

    try {
      const { data, error } = await supabase
        .from('wishes')
        .insert({ sender, message })
        .select('id, sender, message, created_at')
        .single();

      if (error || !data) throw error ?? new Error('Supabase returned no wish');

      appendWish(toWishMessage(data as SupabaseWishRow));
      setWishSyncStatus('connected');
      setWishSyncMessage('');
      return true;
    } catch {
      appendWish(fallbackWish());
      setWishSyncStatus('fallback');
      setWishSyncMessage('Ucapan disimpan di perangkat ini karena Supabase tidak tersedia.');
      return false;
    }
  };

  useEffect(() => {
    if (!supabase) {
      setWishSyncStatus('fallback');
      setWishSyncMessage('Supabase belum dikonfigurasi. Ucapan disimpan di perangkat ini.');
      return;
    }

    const client = supabase;
    let active = true;
    const channel = client
      .channel('public-wishes')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'wishes' }, (payload) => {
        if (!active) return;
        appendWish(toWishMessage(payload.new as SupabaseWishRow));
        setWishSyncStatus('connected');
        setWishSyncMessage('');
      })
      .subscribe((status) => {
        if (!active) return;
        if (status === 'SUBSCRIBED') {
          setWishSyncStatus('connected');
          setWishSyncMessage('');
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setWishSyncStatus('fallback');
          setWishSyncMessage('Realtime tidak tersedia. Ucapan baru tetap dapat dikirim.');
        }
      });

    const loadWishes = async () => {
      const { data, error } = await client
        .from('wishes')
        .select('id, sender, message, created_at')
        .order('created_at', { ascending: false });

      if (!active) return;
      if (error) {
        setWishSyncStatus('fallback');
        setWishSyncMessage('Ucapan lokal ditampilkan karena Supabase tidak tersedia.');
        return;
      }

      const remoteWishes = (data ?? []).map((row) => toWishMessage(row as SupabaseWishRow));
      setCustomWishes((current) => {
        const merged = mergeUniqueWishes(remoteWishes, current);
        storeLocal(WISHES_STORAGE_KEY, merged);
        return merged;
      });
      setWishSyncStatus('connected');
      setWishSyncMessage('');
    };

    void loadWishes();
    return () => {
      active = false;
      void client.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    if (!invitationMounted) return;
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
  }, [invitationMounted]);

  useEffect(() => {
    if (stage !== 'invitation') return;
    mainRef.current?.focus({ preventScroll: true });
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: 'instant' });
  }, [stage]);

  return (
    <>
      <SvgSprites />

      {stage !== 'invitation' && (
        <InvitationCover
          isOpening={stage === 'opening'}
          onOpen={openInvitation}
          onOpened={() => setStage('invitation')}
        />
      )}

      <div
        ref={pageRef}
        inert={stage !== 'invitation'}
        className="min-h-screen w-full bg-primary relative flex flex-col overflow-x-clip"
      >
        <DynamicAudioIsland ref={audioRef} />
        {invitationMounted && (
          <>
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

            <Navbar />
            <main ref={mainRef} tabIndex={-1}>
              <HeroSection />
              <VenueSection />
              <GiftSection />
              <StorySection />
              <PortraitDeckSection />
              <RsvpSection />
              <ClosingBanner />
              <WishesChatSection
                wishes={wishes}
                onAddWish={handleAddWish}
                syncStatus={wishSyncStatus}
                syncMessage={wishSyncMessage}
              />
              <WishToast messages={toastMessages} />
              <ShareMomentsSection />
            </main>
            <Footer />
          </>
        )}
      </div>
    </>
  );
}
