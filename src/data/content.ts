// ─── Works / Projects ─────────────────────────────────────────────────────────

export type ProjectCategory = 'design' | 'web';

export type GalleryCategory = 'poster' | 'logo' | 'brand' | 'social';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  year: string;
  image: string;
  aspectRatio: string;
}

export interface Project {
  id: string;
  index: string; // e.g. "01"
  year: string; // e.g. "2024"
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  image: string;
  imageAlt: string;
  link: string;
  liveUrl?: string;
  repoUrl?: string;
  aspectRatio: string;
}

// ─── Component Interfaces ──────────────────────────────────────────────────────

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroMockupAsset {
  src: string;
  alt: string;
  tag: string;
  caption: string;
}

export interface SiteContent {
  identity: {
    name: string;
    shortMark: string;
    role: string;
    availabilityShort: string;
    availabilityFull: string;
  };
  navigation: {
    links: NavLinkItem[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    kicker: string;
    headlinePrimary: string;
    headlineAccent: string;
    subheading: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    stats: HeroStat[];
    mockup: {
      browserUrl: string;
      website: HeroMockupAsset;
      poster: HeroMockupAsset;
      logo: HeroMockupAsset;
    };
  };
}

// ─── Project Data ──────────────────────────────────────────────────────────────

export const projects: Project[] = [

  {
    id: 'blessup-cakes',
    index: '01',
    year: '2025',
    title: 'Blessup Cakes & Pastry — Custom Cake Campaign',
    description:
      'A promotional flyer for a custom cake studio, featuring event cakes and a clear call to order.',
    category: 'design',
    tags: ['PRINT', 'SOCIAL', 'FLYER'],
    image: '/images/blessup-cakes-ad.png',
    imageAlt: 'Blessup Cakes & Pastry custom cake promotional campaign design',
    link: '#',
    aspectRatio: 'aspect-[1080/1350]',
  },
  {
    id: 'vince-photography',
    index: '02',
    year: '2025',
    title: 'Vince Photography — Photography & Livestream Promo',
    description:
      'A multi-service promotional flyer for a photography and drone studio, combining brand identity with service highlights.',
    category: 'design',
    tags: ['PRINT', 'FLYER', 'BRANDING'],
    image: '/images/vince-photography-ad.png',
    imageAlt: 'Vince Photography & Livestream promotional flyer design',
    link: '#',
    aspectRatio: 'aspect-[1080/1078]',
  },
  {
    id: 'samantha-election-poster',
    index: '03',
    year: '2026',
    title: 'Samantha Election Poster — Student Campaign Poster',
    description:
      'A campaign poster built around a clear leadership message, with strong hierarchy and a readable call to action.',
    category: 'design',
    tags: ['POSTER', 'PRINT', 'CAMPAIGN'],
    image: '/images/samantha-election-poster.png',
    imageAlt: 'Samantha Student Campaign leadership poster design',
    link: '#',
    aspectRatio: 'aspect-[2480/3508]',
  },
  {
    id: 'ziwani-pms',
    index: '04',
    year: '2026',
    title: 'Ziwani Poultry Management System',
    description:
      'A web platform for running a poultry farm in Meru: farm records, feed and health tracking, sales and delivery, and a customer portal where buyers order and pay by M-Pesa. I designed the UI and built the frontend and backend, with six user roles.',
    category: 'web',
    tags: ['REACT', 'TYPESCRIPT', 'NODE.JS', 'PRISMA', 'TAILWIND'],
    image: '/images/ziwani-pms.webp',
    imageAlt: 'Ziwani Poultry Management System dashboard and customer portal interface',
    link: '#',
    aspectRatio: 'aspect-[16/10]',
  },
  {
    id: 'ziwani-landing',
    index: '05',
    year: '2026',
    title: 'Ziwani Landing Page',
    description:
      'A public landing page for Ziwani Management, designed in Google Stitch and built with HTML and Tailwind CSS. I handled the layout, brand styling and responsive design.',
    category: 'web',
    tags: ['HTML', 'TAILWIND', 'UI DESIGN'],
    image: '/images/ziwani-landing.webp',
    imageAlt: 'Ziwani Management public landing page design',
    link: '#',
    aspectRatio: 'aspect-[16/10]',
  },
];

// ─── Visual Gallery Data ───────────────────────────────────────────────────────

export const gallery: GalleryItem[] = [

  {
    id: 'gallery-1',
    title: 'Blessup Cakes & Pastry Ad',
    category: 'social',
    year: '2025',
    image: '/images/blessup-cakes-ad.png',
    aspectRatio: 'aspect-[1080/1350]',
  },
  {
    id: 'gallery-2',
    title: 'Abicasa Property Agency Flyer',
    category: 'poster',
    year: '2025',
    image: '/images/abicasa-property-ad.png',
    aspectRatio: 'aspect-[720/619]',
  },
  {
    id: 'gallery-3',
    title: 'Nails by Tessa Ad',
    category: 'social',
    year: '2025',
    image: '/images/nails-by-tessa-ad.png',
    aspectRatio: 'aspect-square',
  },
  {
    id: 'gallery-4',
    title: 'Vince Photography Flyer',
    category: 'poster',
    year: '2025',
    image: '/images/vince-photography-ad.png',
    aspectRatio: 'aspect-[1080/1078]',
  },
  {
    id: 'gallery-5',
    title: 'Happy Birthday Card',
    category: 'social',
    year: '2025',
    image: '/images/birthday-card.jpg',
    aspectRatio: 'aspect-square',
  },
  {
    id: 'gallery-6',
    title: 'Samantha Election Poster',
    category: 'poster',
    year: '2026',
    image: '/images/samantha-election-poster.png',
    aspectRatio: 'aspect-[2480/3508]',
  },
  {
    id: 'gallery-7',
    title: 'Church Revival Flyer',
    category: 'poster',
    year: '2022',
    image: '/images/church-revival-flyer.jpg',
    aspectRatio: 'aspect-[695/900]',
  },
];

// ─── Site-wide Content ─────────────────────────────────────────────────────────

export const siteContent: SiteContent = {
  identity: {
    name: 'Graphik Grid',
    shortMark: 'GG',
    role: 'Graphic Designer & Web Developer',
    availabilityShort: 'Available',
    availabilityFull: 'Available for projects',
  },
  navigation: {
    links: [
      { label: 'Work', href: '#work' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Services', href: '#services' },
      { label: 'About', href: '#about' },
      { label: 'Process', href: '#process' },
      { label: 'Contact', href: '#contact' },
    ],
    ctaLabel: 'Hire Me',
    ctaHref: '#contact',
  },
  hero: {
    kicker: '// BRAND SYSTEMS & FRONTEND ENGINEERING',
    headlinePrimary: 'DESIGNER WHO CODES.',
    headlineAccent: 'DEVELOPER WHO DESIGNS.',
    subheading:
      'I build cohesive visual identities and production websites under one roof, uniting graphic craft, typography, and clean React code so nothing gets lost between Figma and launch.',
    primaryCta: {
      label: 'View Selected Work',
      href: '#work',
    },
    secondaryCta: {
      label: "Let's Talk",
      href: '#contact',
    },
    stats: [
      { value: '100%', label: 'Design + Build' },
      { value: '50+', label: 'Projects Shipped' },
      { value: '5+', label: 'Years Experience' },
    ],
    mockup: {
      browserUrl: 'kora-studio.dev',
      website: {
        src: '/images/kora-platform-ui.png',
        alt: 'Kora Studio web platform interface mockup designed and engineered by Muriithi Derrick',
        tag: 'WEB + BRAND',
        caption: 'Kora Platform UI',
      },
      poster: {
        src: '/images/hero-poster.jpg',
        alt: 'Nairobi Type Lab editorial graphic design poster specimen',
        tag: 'POSTER',
        caption: 'Nairobi Type Lab',
      },
      logo: {
        src: '/images/hero-logo.jpg',
        alt: 'Volta geometric logo mark and grid construction specimen',
        tag: 'IDENTITY',
        caption: 'Volta Brand Mark',
      },
    },
  },
};
