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

export interface TechBreakdownItem {
  name: string;
  purpose: string;
}

export interface TechBreakdownGroup {
  category: string;
  items: TechBreakdownItem[];
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  role: string[];
  features: string[];
  stack: string[];
  techBreakdown?: TechBreakdownGroup[];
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
    title: 'Ziwani Management',
    description:
      'A mobile-first poultry farm management monorepo for Ziwani Poultry Farm (Meru, Kenya) covering farm operations, catalogue, customer orders, manual M-Pesa verification, and finance.',
    category: 'web',
    tags: ['REACT 19', 'TYPESCRIPT', 'EXPRESS 5', 'PRISMA 6', 'TAILWIND'],
    image: '/images/ziwani-demo.webp',
    imageAlt: 'Ziwani Management daily farm operations dashboard interface',
    link: '#',
    repoUrl: 'https://github.com/beingickonic/ziwani-management-sys',
    aspectRatio: 'aspect-[16/9]',
    caseStudy: {
      overview:
        'A poultry farm management web application for Ziwani Poultry Farm (Meru, Kenya; Africa/Nairobi timezone), built as a mobile-first responsive npm workspaces monorepo (client, server, shared) with future Capacitor mobile packaging in mind.',
      problem:
        'Paper clipboards and scattered farm notebooks kept daily poultry house records, feed and health tracking, customer orders, and finances disconnected. The farm needed one centralised, role-aware system to replace manual tracking.',
      role: [
        'UI and UX design',
        'Frontend development',
        'Backend and database development',
      ],
      features: [
        'Cookie-based JWT sessions (HttpOnly, SameSite=Lax) with HMAC-SHA256 anti-CSRF protection, rate limiting, and 5-attempt login lockout',
        'Admin user management for approving pending customer registrations, role assignment, and audit logging',
        'Live Today Dashboard and farm modules for houses, flocks, egg production, feed stock, and poultry health/vaccinations',
        'Product catalogue, shopping cart, checkout, and manual M-Pesa payment verification workflow',
        'Finance workspace with automatic income entries on verified order payments, category breakdowns, and CSV export',
        'Internal KES integer minor-unit currency handling (displayed as KSh) and DD/MM/YYYY Africa/Nairobi date formatting',
      ],
      stack: [
        'React 19',
        'TypeScript',
        'Vite 8',
        'Tailwind CSS 3.4',
        'React Router v6',
        'TanStack Query v5',
        'React Hook Form',
        'Zod',
        'Node.js',
        'Express 5',
        'Prisma 6',
        'SQLite',
        'Vitest',
        'Playwright',
      ],
      techBreakdown: [
        {
          category: 'Frontend',
          items: [
            { name: 'React 19 & TypeScript', purpose: 'Type-safe component UI across internal operations and customer portal.' },
            { name: 'Vite 8 & Tailwind CSS 3.4', purpose: 'Fast bundling and mobile-first responsive styling.' },
            { name: 'React Router v6', purpose: 'Client-side routing with 6-role route guards.' },
            { name: 'TanStack Query v5', purpose: 'Server-state caching, synchronization, and refetching.' },
            { name: 'React Hook Form & Zod', purpose: 'Form state management with shared schema validation.' },
            { name: 'Lucide React', purpose: 'Consistent UI iconography.' },
          ],
        },
        {
          category: 'Backend',
          items: [
            { name: 'Node.js & Express 5', purpose: 'REST API server running via tsx in an npm workspaces monorepo.' },
            { name: 'JWT, bcryptjs & HMAC-SHA256', purpose: 'HttpOnly cookie sessions, password hashing, tokenVersion revocation, and anti-CSRF protection.' },
            { name: 'Helmet, CORS & Rate Limit', purpose: 'HTTP security headers, origin control, and brute-force protection.' },
          ],
        },
        {
          category: 'Database & Infrastructure',
          items: [
            { name: 'Prisma ORM 6', purpose: 'Type-safe schema, migrations, and transactional stock/ledger queries.' },
            { name: 'SQLite', purpose: 'Relational database structured for clean portability to PostgreSQL.' },
          ],
        },
        {
          category: 'Tools & Testing',
          items: [
            { name: 'Vitest, Supertest & Testing Library', purpose: 'Unit and API/UI integration test suites across shared, server, and client.' },
            { name: 'Playwright & Git', purpose: 'Multi-viewport browser QA verification and version control.' },
          ],
        },
      ],
      screenshots: [],
    },
  },
  {
    id: 'nexustech-hub',
    index: '05',
    year: '2026',
    title: 'NexusTech Hub',
    description:
      'A modern e-commerce platform for tech enthusiasts in Kenya. Shoppers browse electronics, manage a cart and wishlist, and pay with M-Pesa, card or PayPal. Admins run inventory, customers and sales from a dashboard.',
    category: 'web',
    tags: ['REACT 19', 'TAILWIND', 'SUPABASE', 'CAPACITOR 8'],
    image: '/images/nexustechhub.webp',
    imageAlt: 'NexusTech Hub e-commerce platform and admin dashboard preview',
    link: '#',
    repoUrl: 'https://github.com/beingickonic/NexusTech-Hub-',
    aspectRatio: 'aspect-[1536/1024]',
    caseStudy: {
      overview:
        'NexusTech Hub is an e-commerce and multi-portal ERP platform for tech buyers in Kenya, built as a thin client on a serverless Supabase backend with PWA support and Capacitor Android packaging.',
      problem:
        'Buying electronics online in Kenya needs local payment methods and trustworthy checkout. The platform combines M-Pesa, card and PayPal payments with inventory that stays accurate, and gives the shop owner one place to manage products, customers and sales.',
      role: ['Full-stack development'],
      features: [
        'Secure sign-up, login and password recovery with Supabase Auth and PostgreSQL Row Level Security (RLS)',
        'Product catalogue with category navigation, filtering, warehouse and inventory checks',
        'Persistent cart and wishlist tied to each user',
        'Checkout with M-Pesa STK Push, Flutterwave and PayPal via Supabase Edge Functions',
        'Admin dashboard with customer management, procurement/ERP modules, and Recharts sales analytics',
        'PDF invoices generated via jsPDF / Edge Functions and email dispatch',
        'PWA support and native Android build using Capacitor 8',
      ],
      stack: [
        'React 19',
        'TypeScript',
        'Vite 8',
        'Tailwind CSS 3.4',
        'React Router v7',
        'Framer Motion',
        'Recharts',
        'Supabase',
        'PostgreSQL',
        'Edge Functions',
        'Capacitor 8',
        'Sentry',
        'Vercel',
      ],
      techBreakdown: [
        {
          category: 'Frontend',
          items: [
            { name: 'React 19 & TypeScript', purpose: 'Component architecture across storefront, admin, and ERP portals.' },
            { name: 'Vite 8 & vite-plugin-pwa', purpose: 'Production bundling, chunk splitting, and Progressive Web App manifest.' },
            { name: 'Tailwind CSS 3.4 & Framer Motion', purpose: 'Responsive utility styling and UI motion.' },
            { name: 'React Router v7', purpose: 'Multi-portal client-side routing.' },
            { name: 'Recharts, Lucide React & jsPDF', purpose: 'Sales analytics charts, icons, toast notifications, and client-side PDFs.' },
          ],
        },
        {
          category: 'Backend',
          items: [
            { name: 'Supabase Edge Functions (Deno)', purpose: 'Serverless payment webhooks/initiation (M-Pesa, Flutterwave, PayPal), invoice generation, and email dispatch.' },
            { name: 'Vercel Serverless API', purpose: 'Admin user management endpoint (api/admin-users.js).' },
            { name: 'Supabase Auth', purpose: 'JWT-based user authentication and session management.' },
          ],
        },
        {
          category: 'Database & Infrastructure',
          items: [
            { name: 'PostgreSQL (Supabase)', purpose: 'Relational database with SQL migrations and Row Level Security (RLS) policies.' },
            { name: 'Vercel', purpose: 'Frontend hosting with SPA rewrites and security headers.' },
            { name: 'Sentry', purpose: 'Real-time error monitoring across web and Capacitor builds.' },
          ],
        },
        {
          category: 'Mobile',
          items: [
            { name: 'Capacitor 8 (Android / iOS)', purpose: 'Native Android project with Gradle, push notifications, network status, and splash/status bar plugins.' },
          ],
        },
        {
          category: 'Tools & Development',
          items: [
            { name: 'ESLint 10, Supabase CLI & Git', purpose: 'Code linting, database/function deployments, and version control.' },
          ],
        },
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
    title: 'Frontend Development',
    items: [
      'HTML/CSS',
      'JavaScript',
      'TypeScript',
      'React 19',
      'Tailwind CSS',
      'React Router',
      'TanStack Query',
      'Vite',
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Development',
    items: [
      'Node.js',
      'Express 5',
      'PHP',
      'REST APIs',
      'Supabase Edge Functions',
      'Zod',
    ],
  },
  {
    id: 'database',
    index: '03',
    title: 'Database Management',
    items: [
      'PostgreSQL',
      'Prisma ORM',
      'SQLite',
      'Supabase (RLS)',
      'MySQL',
    ],
  },
  {
    id: 'mobile',
    index: '04',
    title: 'Mobile Application Development',
    items: ['Capacitor', 'Android (Java/Kotlin)', 'PWA'],
  },
  {
    id: 'design',
    index: '05',
    title: 'UI/UX & Graphic Design',
    items: ['Photoshop', 'Illustrator', 'Canva', 'Figma', 'Brand Identity'],
  },
  {
    id: 'media',
    index: '06',
    title: 'Photography & Videography',
    items: ['Premiere Pro', 'CapCut', 'Photography', 'Videography'],
  },
  {
    id: 'tools',
    index: '07',
    title: 'Development Tools & Technologies',
    items: [
      'Git',
      'GitHub',
      'Vitest',
      'Playwright',
      'ESLint',
      'Oxlint',
      'Vercel',
    ],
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
