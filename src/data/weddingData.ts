export const WEDDING_IMAGES = {
  portraitClosing:
    'https://lh3.googleusercontent.com/aida/ALJJyrD6fHcj4U1aH9WP_2gwI3nOM12Pgq39bYRPMbxrPPCbIdJ2nyB5_1rw5O0en0OiiaVqbBFgA93jLjzxvueBzoTgv4EMEKqLNd58fkGafNM1bDtd9zYoHPIUZllF_ThwSTkljaysJB9lRB9PFOy0xBgJhsrhhcOJ-bmDHZ-Opk7KK-hagyeTy3erlboz9mVUv-YgNa-fb-pMr-huwLvGgy0VOBJ6mXTnUc2UXJrdAO5LptINgRFRCMbE4Q',
  portraitJavanese1:
    'https://lh3.googleusercontent.com/aida/ALJJyrCV27GEPsFiCxzTnbo9DfZrJVsGz3lpVlzQFiaYlwGabmhfY_H9ZzVny3i3aBCWGqFG59iqC5Th9cjcD2yA62OOmqS5LgO66tjNP1XI2Pf75xhdtYawADK7_6r3FzXSV0oiD9Qwb3X1KYSJ8SF1b9NIhF4r411-rJ5KqSZX-2cmRbgG123aTLeAHdTydL-CfnRiLpcoxZdg-0igynOp9TnTcINDtNosl6C-r2xIyqsYkCRrw_Q4sTkEdAVSUd0',
  portraitJavanese2:
    'https://lh3.googleusercontent.com/aida/ALJJyrDzljxIZy10mgDrmlBs7rAe4wbJHJ-HBzdOxozacrAXSQiqsjDYBcjPmNISNaLSQaszU4942bltVHDMjnoObCPEpkOLUEaJSmDhvhTU8MNnr9zrgNO0r81sEpET-okskuQUcKNlcv4V9XjIFLQBIAL5Gt2tSTAP24N-gEMPNeyDAZ_eCIlN-CaTjcpYJgzIC_JKWrBITTN_npq6FddU8j69-g2O5K4o-eE-856Mr9pzIaHN-9bsYeGwBMmsIw',
  portraitMaroon1:
    'https://lh3.googleusercontent.com/aida/ALJJyrAw_C3jw8cncNN93vZRR-7Pj2idFNa1GHhnOKj0oPw5CpuRW1Pc2BHWwtWMnnb4Eos2SGNnk3a1ew8r99Q7mYSFufxJZD_gHPBjIRRpo-CrokRtVCljCbjxGYMk_c3Xuc_C1rXpwcW_5NA9RpUmbxxaRrfuoZ6sAUwONb1R0To3kmJkTFtsVdNAdI-qq8IMOh0HWNRyX0ToPtxY8QkgY-5b_wXT6i-Hc4kgOKbcA-8sxlyBjdQ7FgjRxuWC',
} as const;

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
    src: WEDDING_IMAGES.portraitJavanese1,
    alt: 'Putri and Teddy in black Javanese beskap and kebaya',
    caption: 'Javanese Heritage',
  },
  {
    id: 1,
    src: WEDDING_IMAGES.portraitJavanese2,
    alt: 'Putri and Teddy seated together in Javanese attire',
    caption: 'Timeless Serenade',
  },
  {
    id: 2,
    src: WEDDING_IMAGES.portraitMaroon1,
    alt: 'Putri and Teddy in maroon and gold songket wedding attire',
    caption: 'Royal Songket',
  },
  {
    id: 3,
    src: WEDDING_IMAGES.portraitClosing,
    alt: 'Putri and Teddy smiling warmly at each other',
    caption: 'With Love, Forever',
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
    sender: 'Putri & Teddy',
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
