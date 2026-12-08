import weddingCouple from '../media/wedding-couple.webp';
import javaneseProcession from '../media/javanese-procession.webp';
import kebayaProcession from '../media/kebaya-procession.webp';
import weddingStage from '../media/wedding-stage.webp';

export const WEDDING = {
  couple: 'Putri & Teddy',
  initials: 'PT',
  date: 'December 12, 2026',
  day: 'Saturday',
  city: 'Jakarta Selatan',
  venue: 'Aldevco Octagon Building',
  address: 'Jl. Wr. Jati Barat Raya No.75, RT.12/RW.5, Kalibata, Kec. Pancoran, Kota Jakarta Selatan, DKI Jakarta 12740',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aldevco+Octagon+Building+Jakarta',
  akad: '08.00 WIB – 09.30 WIB',
  reception: '11.00 WIB – 13.00 WIB',
  rsvpDeadline: 'December 10, 2026',
  gift: {
    bank: 'Bank BCA',
    account: '5240889102',
    displayNumber: '5240 8891 02',
    recipient: 'Putri Maharani',
  },
} as const;

export const WEDDING_IMAGES = {
  couple: weddingCouple,
  procession: javaneseProcession,
  kebaya: kebayaProcession,
  stage: weddingStage,
} as const;

export const PHOTO_CREDIT = {
  author: 'Bennylin',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  originals: [
    ['Couple', '21'],
    ['Procession', '04'],
    ['Kebaya', '07'],
    ['Wedding stage', '05'],
  ].map(([label, number]) => ({
    label,
    url: `https://commons.wikimedia.org/wiki/File:Pernikahan_Jawa-Javanese_Wedding_2011_Bennylin_${number}.jpg`,
  })),
};

export interface StoryMilestone {
  kicker: string;
  title: string;
  description: string;
}

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    kicker: '2022 • First Met',
    title: 'An Unexpected Hello',
    description:
      "Putri & Teddy first met at a friend's gathering in South Jakarta, bonding over coffee and shared dreams.",
  },
  {
    kicker: '2025 • The Proposal',
    title: 'A Promise Under Twilight',
    description:
      "Surrounded by family blessings, Teddy asked for Putri's hand to build a warm home together.",
  },
  {
    kicker: 'Dec 12, 2026 • Forever',
    title: 'Beginning Our Chapter',
    description:
      'With gratitude, we invite our dearest family and friends to witness our sacred Akad and Reception.',
  },
];

export interface PortraitCardItem {
  id: number;
  src: string;
  alt: string;
  caption: string;
}

export const PORTRAIT_CARDS: PortraitCardItem[] = [
  {
    id: 0,
    src: WEDDING_IMAGES.couple,
    alt: 'Bride and groom in blue and gold during a Javanese wedding ceremony',
    caption: 'The Wedding Couple',
  },
  {
    id: 1,
    src: WEDDING_IMAGES.procession,
    alt: 'Wedding procession with guests in black Javanese beskap',
    caption: 'Javanese Procession',
  },
  {
    id: 2,
    src: WEDDING_IMAGES.kebaya,
    alt: 'Guests in blue and gold kebaya during a wedding procession',
    caption: 'Traditional Kebaya',
  },
  {
    id: 3,
    src: WEDDING_IMAGES.stage,
    alt: 'A traditional wedding stage with a gold backdrop and floral decorations',
    caption: 'The Wedding Stage',
  },
];

export interface WishMessage {
  id: string;
  sender: string;
  time: string;
  message: string;
  isCouple?: boolean;
  tone?: 'primary' | 'secondary';
}

export const INITIAL_WISHES: WishMessage[] = [
  {
    id: 'w-1',
    sender: 'Widdy',
    time: '13:42',
    message: 'Happy wedding mba Putri dan ka Teddy, bahagia selalu!',
    tone: 'primary',
  },
  {
    id: 'w-2',
    sender: 'Mega',
    time: '13:44',
    message: 'Bismillah lancar-lancar bestie! Bahagia dunia akhirat.',
    tone: 'secondary',
  },
  {
    id: 'w-3',
    sender: WEDDING.couple,
    time: '13:45',
    message: 'Terima kasih banyak doa baiknya teman-teman, ditunggu kehadirannya!',
    isCouple: true,
  },
  {
    id: 'w-4',
    sender: 'Dini',
    time: '13:46',
    message: 'Selamat ya Putri sayang, semoga lancar semuanya sampai hari H.',
    tone: 'primary',
  },
  {
    id: 'w-5',
    sender: 'Tria Fitriani',
    time: '13:48',
    message: 'Selamat ya! Bismillah lancar-lancar dan sehat selalu sampai hari bahagianya.',
    tone: 'secondary',
  },
  {
    id: 'w-6',
    sender: 'Khansa',
    time: '13:51',
    message: 'Aww terharu.. lancar lancar sahabatku! See you di pelaminan.',
    tone: 'primary',
  },
  {
    id: 'w-7',
    sender: 'Rifdah Fajri',
    time: '13:55',
    message: 'Barakallahu lakuma wa baraka alaikuma! Doa terbaik untuk Putri & Teddy.',
    tone: 'secondary',
  },
];

export const INITIAL_TOAST_MESSAGES: string[] = [
  'Widdy: Happy wedding mba Putri!',
  'Mega: Bismillah lancar-lancar bestie!',
  'Dini: Semoga lancar sampai hari H.',
  'Tria: Sehat selalu sampai hari bahagianya!',
];
