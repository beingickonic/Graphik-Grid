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

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  role: string[];
  features: string[];
  stack: string[];
  screenshots: { src: string; alt: string }[];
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
  caseStudy?: ProjectCaseStudy;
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

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organisation: string;
  period: string;
  description: string;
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
  whatsapp: {
    href: string;
    ariaLabel: string;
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
    image: '/images/blessup-cakes-ad.webp',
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
    image: '/images/vince-photography-ad.webp',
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
    image: '/images/samantha-election-poster.webp',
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
    caseStudy: {
      overview:
        'A web platform for running Ziwani Poultry Farm in Meru. It brings daily farm records, feed and health tracking, sales and deliveries, and a customer ordering portal into one system.',
      problem:
        'Records lived on paper clipboards and scattered notebooks, so feed, flock health, sales and money were never connected. The farm needed one place to record daily work, spot problems early, and take and deliver customer orders.',
      role: [
        'UI and UX design',
        'Frontend development',
        'Backend and database development',
      ],
      features: [
        'Daily records for eggs, feed and flock health',
        'Six user roles: admin, manager, worker, dispatcher, driver and customer',
        'Customer portal with self sign-up, admin approval and online ordering',
        'Delivery zones with set delivery fees',
        'Manual M-Pesa payment flow, where the customer enters the transaction code and the admin confirms the order as paid',
        'Driver module for assigned deliveries',
      ],
      stack: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express',
        'Prisma',
      ],
      screenshots: [],
    },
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
  {
    id: 'nexustech-hub',
    index: '06',
    year: '2026',
    title: 'NexusTech Hub',
    description:
      'A modern e-commerce platform for tech enthusiasts in Kenya. Shoppers browse electronics, manage a cart and wishlist, and pay with M-Pesa, card or PayPal. Admins run inventory, customers and sales from a dashboard.',
    category: 'web',
    tags: ['REACT', 'TAILWIND', 'SUPABASE', 'CAPACITOR'],
    image: '/images/nexustechhub.webp',
    imageAlt: 'NexusTech Hub e-commerce platform and admin dashboard preview',
    link: '#',
    repoUrl: 'https://github.com/beingickonic/NexusTech-Hub-',
    aspectRatio: 'aspect-[1536/1024]',
    caseStudy: {
      overview:
        'NexusTech Hub is an e-commerce platform for tech buyers in Kenya, built as a thin client on a serverless backend. It handles accounts, a product catalogue, carts, secure payments and an admin dashboard.',
      problem:
        'Buying electronics online in Kenya needs local payment methods and trustworthy checkout. The platform combines M-Pesa, card and PayPal payments with inventory that stays accurate, and gives the shop owner one place to manage products, customers and sales.',
      role: ['Full-stack development'],
      features: [
        'Secure sign-up, login and password recovery with Supabase Auth',
        'Product catalogue with category navigation, filtering and inventory checks',
        'Persistent cart and wishlist tied to each user',
        'Checkout with M-Pesa STK Push, Flutterwave and PayPal',
        'Admin dashboard with customer management, inventory and sales analytics charts',
        'PDF invoices generated and emailed automatically through Edge Functions',
        'Android app build using Capacitor',
      ],
      stack: [
        'React 19',
        'Vite',
        'Tailwind CSS',
        'Supabase',
        'PostgreSQL',
        'Edge Functions',
        'Capacitor',
        'Sentry',
        'Vercel',
      ],
      screenshots: [],
    },
  },
];

// ─── Visual Gallery Data ───────────────────────────────────────────────────────

export const gallery: GalleryItem[] = [

  {
    id: 'gallery-1',
    title: 'Blessup Cakes & Pastry Ad',
    category: 'social',
    year: '2025',
    image: '/images/blessup-cakes-ad.webp',
    aspectRatio: 'aspect-[1080/1350]',
  },
  {
    id: 'gallery-2',
    title: 'Abicasa Property Agency Flyer',
    category: 'poster',
    year: '2025',
    image: '/images/abicasa-property-ad.webp',
    aspectRatio: 'aspect-[720/619]',
  },
  {
    id: 'gallery-3',
    title: 'Nails by Tessa Ad',
    category: 'social',
    year: '2025',
    image: '/images/nails-by-tessa-ad.webp',
    aspectRatio: 'aspect-square',
  },
  {
    id: 'gallery-4',
    title: 'Vince Photography Flyer',
    category: 'poster',
    year: '2025',
    image: '/images/vince-photography-ad.webp',
    aspectRatio: 'aspect-[1080/1078]',
  },
  {
    id: 'gallery-5',
    title: 'Happy Birthday Card',
    category: 'social',
    year: '2025',
    image: '/images/birthday-card.webp',
    aspectRatio: 'aspect-square',
  },
  {
    id: 'gallery-6',
    title: 'Samantha Election Poster',
    category: 'poster',
    year: '2026',
    image: '/images/samantha-election-poster.webp',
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

// ─── Skills & Experience Data ──────────────────────────────────────────────────

export const skills: SkillGroup[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    items: ['HTML/CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
  },
  {
    id: 'backend-mobile',
    index: '02',
    title: 'Backend & Mobile',
    items: ['PHP', 'Node.js', 'Android (Java/Kotlin)'],
  },
  {
    id: 'design',
    index: '03',
    title: 'Design',
    items: ['Photoshop', 'Illustrator', 'Canva'],
  },
  {
    id: 'media',
    index: '04',
    title: 'Media',
    items: ['Premiere Pro', 'CapCut', 'Photography'],
  },
];

export const experience: ExperienceItem[] = [
  {
    id: 'freelance-creative',
    title: 'Freelance Graphic Designer, Photographer & Videographer',
    organisation: 'Self-Employed / Graphik Grid',
    period: '2022 – Present',
    description:
      'Brand identity, social media graphics, posters, photography and video for local clients.',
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
      { value: '10+', label: 'Projects Shipped' },
      { value: '4+', label: 'Years Experience' },
    ],
    mockup: {
      browserUrl: 'graphikgrid.dev',
      website: {
        src: '/images/kora-platform-ui.webp',
        alt: 'Graphik Grid web platform interface mockup designed and engineered by Muriithi Derrick',
        tag: 'WEB + BRAND',
        caption: 'Graphik Grid UI',
      },
      poster: {
        src: '/images/hero-poster.jpg',
        alt: 'Nairobi Type Lab editorial graphic design poster specimen',
        tag: 'POSTER',
        caption: 'Nairobi Type Lab',
      },
      logo: {
        src: '/images/nexustechhub.webp',
        alt: 'NexusTechHub logo mark and grid',
        tag: 'IDENTITY',
        caption: 'NexusTechHub',
      },
    },
  },
  whatsapp: {
    href: 'https://wa.me/254728097596?text=Hi%20Derrick%2C%20I%20found%20your%20portfolio',
    ariaLabel: 'Chat on WhatsApp',
  },
};
