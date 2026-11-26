/* ============================================================================
   SINGLE SOURCE OF TRUTH PORTFOLIO DATA (src/data/data.ts)
   Edit this file to update your personal information, hero headings, about bio,
   projects, skills, experience, education, and blog posts.
   All pages and SEO metadata read directly from these exports.
   ============================================================================ */

/* --------------------------------------------------------------------------
   1. TYPE DEFINITIONS (CMS-Ready for Sanity / Contentful Integration)
   -------------------------------------------------------------------------- */

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  imageUrl: string;
  imageAlt: string;
  tags: string[];
  yearRole: string;
  problem: string;
  approach: string;
  outcome: string;
  repoName?: string;
  demoSubtitle: string;
  featuredOnHome?: boolean;
  /** Optional external demo URL if not using the built-in interactive preview */
  externalDemoUrl?: string;
  /** Optional external GitHub URL */
  externalRepoUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  period: string;
  company: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  period: string;
  institution: string;
  summary: string;
}

export interface WorkingPrinciple {
  title: string;
  description: string;
}

export interface BlogBlock {
  type: 'lead' | 'paragraph' | 'heading' | 'code' | 'takeaway';
  text: string;
  title?: string;
}

export interface BlogSeo {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  /** ISO 8601 date (YYYY-MM-DD) maps directly from Sanity/Contentful publishedAt */
  publishedAt: string;
  updatedAt?: string;
  dateShort: string;
  dateLong: string;
  readTimeMinutes: number;
  readTime: string;
  category: string;
  excerpt: string;
  author: {
    name: string;
    role: string;
  };
  seo: BlogSeo;
  nextTitle: string;
  nextSlug: string;
  blocks: BlogBlock[];
}

/* --------------------------------------------------------------------------
   2. SITE IDENTITY & GLOBAL INFO (Edit once updates Header, Footer, SEO)
   -------------------------------------------------------------------------- */

export const SITE_INFO = {
  name: 'Abdul Wahab',
  role: 'Frontend Web Developer (React.js | Next.js | WooCommerce)',
  email: 'abdulwahab12.pk@gmail.com',
  phone: '0323-2368390',
  location: 'Karachi, Pakistan',
  website: 'frontendbywahab.netlify.app',
  availability: 'Open to freelance web development projects, WordPress & WooCommerce stores, and select consulting.',
  footerNote: '© 2026 Abdul Wahab. Frontend Web Developer Karachi, Pakistan.',
  portraitUrl:
    '/public/abdul wahab.jpeg',
  portraitAlt: 'Portrait of Abdul Wahab, Frontend Web Developer',
  social: {
    linkedinLabel: 'LinkedIn',
    linkedinUrl: 'https://linkedin.com/in/aws-abdul-wahab',
    githubLabel: 'GitHub',
    githubUrl: 'https://github.com/Abdulwahab76',
  },
  seo: {
    siteName: 'Abdul Wahab',
    locale: 'en_US',
    defaultTitle: 'Abdul Wahab Frontend Web Developer',
    defaultDescription:
      'Frontend Web Developer specializing in React.js, Next.js, Tailwind CSS, WooCommerce, and Payload CMS. Building fast, accessible, high-converting websites and e-commerce stores.',
    defaultImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrACwcN25Yf4RUmRhBsNS874YWAjZ11-5OvySND7nSF_9TlZ-S3_W8zqdgyvYC2QJWREMzhfLQu6dT6NUHojUOi4BO6Lthbm5O0fzuvdn45FND9fGvuZ368_Uw6TA1AGBX1xN5xSC2jBavCPwgKcquUjC0Bp7sM4FZ3rmCAzAE5CNuyrppIyO2qbPF_hXJs5JmOC7g-bLyX-uTQ2JZVZxgYu7VBiSFA9c3e8B-aEnFO1i02fFOFwxHb7vg',
    keywords: [
      'Abdul Wahab',
      'Frontend Developer',
      'WordPress Developer',
      'WooCommerce',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Payload CMS',
      'Web Developer Karachi',
      'E-commerce Developer',
    ],
  },
};

export interface RouteSeoMeta {
  title: string;
  description: string;
  type: 'website' | 'profile' | 'article';
  keywords?: string[];
  ogImage?: string;
}

/** Route-level SEO metadata edit here to update <title>, meta description, and OpenGraph per page */
export const ROUTE_SEO: Record<'/' | '/projects' | '/about' | '/blog' | '/contact', RouteSeoMeta> = {
  '/': {
    title: 'Abdul Wahab Frontend Web Developer',
    description:
      'Frontend Web Developer specializing in React.js, Next.js, Tailwind CSS, WooCommerce, and Payload CMS. Building fast, accessible, high-converting websites and e-commerce stores.',
    type: 'website',
    keywords: ['Abdul Wahab', 'Frontend Developer', 'WordPress Developer', 'WooCommerce', 'React', 'Next.js'],
  },
  '/projects': {
    title: 'Projects Abdul Wahab',
    description:
      'Detailed notes on selected web applications covering interface structure, accessibility decisions, and frontend architecture across live client projects.',
    type: 'website',
    keywords: ['Frontend Projects', 'Web Development', 'React Architecture', 'UI Engineering'],
  },
  '/about': {
    title: 'About Abdul Wahab',
    description:
      'Background, engineering principles, work experience, and education of frontend & WordPress developer Abdul Wahab.',
    type: 'profile',
    keywords: ['About Abdul Wahab', 'Frontend Developer Experience', 'WordPress WooCommerce', 'UI Engineering Principles'],
  },
  '/blog': {
    title: 'Blog Abdul Wahab',
    description:
      'Essays and practical engineering notes on React, Next.js, TypeScript, web accessibility, and maintainable CSS architecture.',
    type: 'website',
    keywords: ['Frontend Blog', 'React Essays', 'Accessibility Articles', 'TypeScript Patterns'],
  },
  '/contact': {
    title: 'Contact Abdul Wahab',
    description:
      'Get in touch with Abdul Wahab regarding frontend & WordPress web development projects, WooCommerce stores, or consulting.',
    type: 'website',
    keywords: ['Contact Abdul Wahab', 'Hire Frontend Developer', 'WordPress Developer', 'React Consulting'],
  },
};

/** Optional section-level SEO metadata for hash navigation on the Home page */
export const SECTION_SEO: Record<string, {title: string; description: string}> = {
  projects: {
    title: 'Projects Abdul Wahab',
    description:
      'Recent websites and e-commerce platforms delivered for clients across Pakistan, the UK, and Australia spanning corporate, engineering, event management, sportswear, and healthcare sectors.',
  },
  about: {
    title: 'About Abdul Wahab',
    description:
      'Frontend Web Developer based in Karachi, Pakistan, specializing in React.js, Next.js, WooCommerce, and Payload CMS.',
  },
  contact: {
    title: 'Contact Abdul Wahab',
    description:
      'Reach out directly to discuss frontend engineering roles, web projects, or open-source work.',
  },
};

/* --------------------------------------------------------------------------
   3. PAGE HEADINGS & COPY (Edit all main headings and intro text here)
   -------------------------------------------------------------------------- */

export const HOME_CONTENT = {
  heroGreeting: 'Hello, I am Abdul Wahab.',
  heroHeading: 'Frontend Web Developer',
  heroLead:
    'I build high-converting business websites, e-commerce stores, and scalable web applications using React.js, Next.js, Tailwind CSS, WordPress, Elementor Pro, and WooCommerce backed by Firebase, Supabase, and Payload CMS.',
  primaryCtaLabel: 'View Projects',
  secondaryCtaLabel: 'Contact Me',

  projectsHeading: 'Featured Live Projects',
  projectsLead:
    'Recent websites and e-commerce platforms delivered for clients across Pakistan, the UK, and Australia spanning corporate, engineering, event management, sportswear, and healthcare sectors.',

  aboutHeading: 'About',
  aboutParagraphs: [
    "I'm Abdul Wahab, a Frontend Web Developer based in Karachi, Pakistan. I specialize in building high-converting business websites, e-commerce stores, and scalable web applications using React.js, Next.js, Tailwind CSS, WordPress, Elementor Pro, and WooCommerce backed by Firebase, Supabase, and Payload CMS.",
    'My work spans responsive UI architecture, custom theme and plugin adjustments, payment gateway integration, technical SEO, and performance optimization. I have delivered end-to-end websites for local and international clients across corporate, engineering, event management, sportswear, and healthcare sectors.',
  ],

  skillsHeading: 'Skills',
  experienceHeading: 'Experience & Education',

  contactHeading: 'Contact',
  contactLead:
    "Looking for a Frontend Web Developer for your next project? Whether it's a custom website, WooCommerce store, or React application, feel free to reach out directly.",
};

export const ABOUT_CONTENT = {
  pageTitle: 'About',
  pageLead:
    'Frontend Web Developer focused on clarity, web standards, and building software that ages gracefully.',
  narrativeHeading: 'Background & Approach',
  narrativeParagraphs: [
    "I'm Abdul Wahab, a Frontend Web Developer based in Karachi, Pakistan, specializing in modern Frontend Engineering and CMS development. My work sits at the intersection of interface design and reliable engineering building high-converting business websites, e-commerce stores, and scalable web applications.",
    'I am experienced in React.js, Next.js, Tailwind CSS, WordPress, Elementor Pro, and WooCommerce, backed by Firebase, Supabase, and Payload CMS. I focus on responsive UI architecture, custom theme and plugin adjustments, payment gateway integration, technical SEO, and performance optimization across live production sites.',
    'Outside of client and product work, I write technical notes on accessibility and CSS architecture, and build small open-source utilities for developer workflows.',
  ],
  principlesHeading: 'How I Work',
  ctaHeading: 'Want to work together?',
  ctaLead: "I'm currently open to freelance web development projects, WordPress & WooCommerce stores, and select consulting.",
  ctaPrimaryLabel: 'Contact Me',
  ctaSecondaryLabel: 'View Projects',
};

export const PROJECTS_CONTENT = {
  pageTitle: 'Projects',
  pageLead:
    'Detailed notes on selected web applications covering interface structure, accessibility decisions, and frontend architecture.',
};

export const BLOG_CONTENT = {
  pageTitle: 'Blog',
  pageLead:
    'Essays and practical notes on React, Next.js, TypeScript, web accessibility, and calm interface design.',
};

export const CONTACT_CONTENT = {
  pageTitle: 'Contact',
  pageLead:
    'Have a frontend role, a product idea, or a technical question? Send a note below or reach out directly by email.',
  directDetailsHeading: 'Direct Details',
  directDetailsSubtext: 'I typically reply within one business day.',
};

/* --------------------------------------------------------------------------
   4. PROJECTS (Add new objects here automatically appears in Grid & Cases)
   -------------------------------------------------------------------------- */

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aurum-noble',
    title: 'Aurum Noble Gold & Silver Store',
    shortDescription:
      'Precious-metals e-commerce platform with live rate displays, cart workflows, and an admin dashboard.',
    imageUrl: '/public/aurum-noble.png',
    imageAlt: 'Aurum Noble gold and silver e-commerce store interface',
    tags: ['React.js', 'Next.js', 'Tailwind CSS', 'Firebase'],
    yearRole: 'Live Project · E-commerce',
    problem:
      'Customers needed a trusted online store for gold and silver with live rate displays, cart workflows, and a secure admin dashboard.',
    approach:
      'Built a full e-commerce frontend with React.js, Next.js, and Tailwind CSS, integrated Firebase for backend services, and implemented live precious-metals rate displays with cart and checkout workflows.',
    outcome: 'A performant, mobile-responsive precious-metals store with live rate tracking and admin dashboard for order management.',
    repoName: 'abdulwahab/aurum-noble',
    demoSubtitle: 'Live Store Preview Precious-metals e-commerce with live rates and cart',
    externalDemoUrl: 'https://gold-store-liard.vercel.app',
    featuredOnHome: true,
  },
  {
    id: 'healthcareketing',
    title: 'HealthCareketing',
    shortDescription:
      'Mobile-first healthcare marketing website with headless CMS collections for services, blogs, and testimonials.',
    imageUrl: '/public/health-care.png',
    imageAlt: 'HealthCareketing healthcare marketing website interface',
    tags: ['Next.js', 'Tailwind CSS', 'Payload CMS'],
    yearRole: 'Live Project · Healthcare',
    problem:
      'A healthcare marketing business needed a mobile-first website with easy-to-manage content collections for services, blogs, and patient testimonials.',
    approach:
      'Developed a mobile-first Next.js website with Tailwind CSS, integrated Payload CMS as a headless CMS for services, blog posts, and testimonial collections, enabling non-technical content updates.',
    outcome: 'A fast, mobile-optimized healthcare marketing site with a headless CMS for effortless content management.',
    repoName: 'abdulwahab/healthcareketing',
    demoSubtitle: 'Live Website Preview Healthcare marketing with headless CMS collections',
    externalDemoUrl: 'https://healthcareketing.com',
    featuredOnHome: true,
  },
  {
    id: 'optimal-dive',
    title: 'Optimal Dive',
    shortDescription:
      'Responsive web application built for fast page loads, modular UI architecture, and intuitive navigation.',
    imageUrl: '/public/optimal-dive.png',
    imageAlt: 'Optimal Dive responsive web application interface',
    tags: ['React.js', 'Next.js', 'Tailwind CSS'],
    yearRole: 'Live Project · Web Application',
    problem:
      'A client needed a responsive web application with fast page loads, modular UI architecture, and intuitive navigation for their users.',
    approach:
      'Engineered a responsive web application using React.js, Next.js, and Tailwind CSS with a modular component architecture optimized for fast page loading and intuitive navigation.',
    outcome: 'A fast, responsive web application with modular UI and smooth navigation across all device sizes.',
    repoName: 'abdulwahab/optimal-dive',
    demoSubtitle: 'Live App Preview Fast, modular responsive web application',
    externalDemoUrl: 'https://optimaldive.com',
    featuredOnHome: true,
  },
  
{
  id: 'Liavia',
  title: 'LiaVia',
  shortDescription:
    'AI-powered organizational intelligence platform designed to analyze workplace communication patterns, uncover organizational dynamics, and improve strategic execution.',
  imageUrl: '/public/liavia.png',
  imageAlt: 'LiaVia AI-powered organizational intelligence platform website',
  tags: ['WordPress', 'Elementor Pro', 'AI Platform'],
  yearRole: 'Live Project · AI & Business Platform',
  problem:
    'Organizations needed a better way to understand internal communication patterns, identify hidden operational bottlenecks, and assess their actual capacity to execute strategic plans.',
  approach:
    'Developed a modern corporate website for LiaVia, presenting its AI-powered organizational diagnostics and intelligence platform. Structured the website around its core offerings, including LiaVia Diagnostics and LiaVia App, with dedicated sections explaining its workflow, security, GDPR compliance, and business value.',
  outcome:
    'A professional, modern corporate platform that communicates LiaVia’s AI-driven organizational intelligence solutions, highlights its key capabilities, and helps businesses understand how to improve strategic execution.',
  repoName: 'abdulwahab/liavia',
  demoSubtitle: 'Live Website Preview · AI-powered Organizational Intelligence Platform',
  externalDemoUrl: 'https://liavia-landing.vercel.app/',
  featuredOnHome: true,
},

{
  id: 'ClinicManagementSystem',
  title: 'Clinic Management System',
  shortDescription:
    'A web-based clinic management system designed to streamline patient consultations and organize day-to-day clinical workflows.',
  imageUrl: '/public/clinic-managment.png',
  imageAlt: 'Clinic Management System consultations interface',
  tags: ['React', 'Web Application', 'Healthcare'],
  yearRole: 'Live Project · Healthcare Management',
  problem:
    'Clinics need an organized digital solution to manage patient consultations and simplify everyday clinical operations while reducing manual administrative work.',
  approach:
    'Developed a web-based clinic management application with a dedicated consultations section, focusing on a structured interface and an accessible workflow for managing clinical activities.',
  outcome:
    'A centralized clinic management interface designed to make consultation-related workflows more organized and accessible.',
  repoName: '',
  demoSubtitle: 'Live Application Preview · Clinic Management System',
  externalDemoUrl: 'https://clinic-management-system-rust.vercel.app',
  featuredOnHome: true,
},

  {
    id: 'sublixs-sportswear',
    title: 'Sublixs Sportswear',
    shortDescription:
      'UK custom sportswear storefront with structured product showcases, inquiry workflows, and responsive UI.',
    imageUrl: '/public/sublixs.png',
    imageAlt: 'Sublixs Sportswear UK custom sportswear storefront interface',
    tags: ['WordPress', 'WooCommerce', 'Elementor Pro'],
    yearRole: 'Live Project · E-commerce',
    problem:
      'A UK-based custom sportswear brand needed a storefront with structured product showcases, customer inquiry workflows, and a responsive UI.',
    approach:
      'Created a custom sportswear e-commerce storefront with WordPress and WooCommerce, featuring structured product showcases, inquiry workflows, and a fully responsive design.',
    outcome: 'A responsive UK sportswear storefront with organized product displays and customer inquiry capabilities.',
    // repoName: 'abdulwahab/sublixs-sportswear',
    demoSubtitle: 'Live Store Preview Custom sportswear storefront with inquiry workflows',
    externalDemoUrl: 'https:// sublixs.com',
    featuredOnHome: true,
  },
  
 
{
  id: 'CyferAgency',
  title: 'Cyfer Agency',
  shortDescription:
    'A modern digital agency website showcasing creative digital solutions, professional services, and brand-focused online experiences.',
  imageUrl: '/public/cyfertech.png',
  imageAlt: 'Cyfer Agency digital agency website interface',
  tags: ['React', 'Web Design', 'Digital Agency', 'UI/UX'],
  yearRole: 'Live Project · Digital Agency',
  problem:
    'A digital agency needed a professional online presence to showcase its services, communicate its brand identity, and build trust with potential clients.',
  approach:
    'Designed and developed a modern digital agency website with a clean visual identity, engaging layouts, and structured sections to present the agency and its digital services.',
  outcome:
    'A professional agency website that strengthens brand presentation, showcases digital services, and provides visitors with a clear path to explore the agency and connect.',
  repoName: '',
  demoSubtitle: 'Live Website Preview · Digital Creative Agency',
  externalDemoUrl: 'https://cyfer-agency.vercel.app/',
  featuredOnHome: true,
},
  {
    id: 'kinoo-events',
    title: 'Kinoo Events',
    shortDescription:
      'Australian event management website designed with clean visual hierarchy, service galleries, and lead forms.',
    imageUrl: '/public/kinno-events.png',
    imageAlt: 'Kinoo Events Australian event management website interface',
    tags: ['WordPress', 'Elementor Pro'],
    yearRole: 'Live Project · Event Management',
    problem:
      'An Australian event management company needed a website with a clean visual hierarchy, service galleries, and lead capture forms.',
    approach:
      'Created an event management website with WordPress and Elementor, featuring clean visual hierarchy, service showcase galleries, and lead generation forms for client inquiries.',
    outcome: 'A clean, professional event management website with service galleries and lead capture forms.',
    // repoName: 'abdulwahab/kinoo-events',
    demoSubtitle: 'Live Website Preview Event management with service galleries and leads',
    externalDemoUrl: 'https://kinooevents.com.au',
    featuredOnHome: true,
  },
];

/* --------------------------------------------------------------------------
   5. SKILLS, EXPERIENCE, EDUCATION & PRINCIPLES
   -------------------------------------------------------------------------- */

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend Development',
    items: [
      'React.js',
      'Next.js',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Responsive & Mobile-First UI',
      'REST APIs',
    ],
  },
  {
    category: 'CMS & E-Commerce',
    items: [
      'WordPress',
      'Elementor Pro',
      'WooCommerce',
      'Payload CMS',
      'Shopify (Liquid)',
      'Custom Theme & Plugin Customization',
    ],
  },
  {
    category: 'Backend & Databases',
    items: [
      'Firebase (Auth, Firestore, Hosting)',
      'Supabase',
      'PHP Customization',
      'Form & Payment Gateway Integrations',
    ],
  },
  {
    category: 'Performance & Tools',
    items: [
      'On-Page & Technical SEO',
      'Core Web Vitals Optimization',
      'Git & GitHub',
      'Vercel',
      'Netlify',
      'cPanel & Hosting Management',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Web Developer (Frontend & WordPress)',
    period: 'Completed · Remote / Karachi',
    company: 'Freelance & Client Projects',
    summary:
      'End-to-end website delivery: designed, developed, and deployed responsive websites and e-commerce platforms for local and international clients (Pakistan, UK, and Australia) across corporate, engineering, event management, sportswear, and healthcare sectors. Built custom WordPress layouts with Elementor Pro, configured WooCommerce product catalogs, variations, and checkout/payment workflows, and performed PHP/CSS customizations to match exact brand guidelines. Engineered interactive web applications using React.js, Next.js, and Tailwind CSS, integrating Firebase, Supabase, and headless CMS solutions (Payload CMS) for dynamic content and admin management. Managed domain/cPanel deployments, cross-browser QA, mobile responsiveness, Core Web Vitals speed tuning, and on-page SEO structure across live production sites.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Diploma of Associate Engineering (DAE) in Computer Information Technology (CIT)',
    period: '2021',
    institution: 'DIMT College',
    summary: 'Computer Information Technology diploma focused on practical computing and information systems.',
  },
  {
    degree: 'Matriculation in Computer Science',
    period: '2018',
    institution: 'The City School',
    summary: 'Secondary school education with a focus on computer science fundamentals.',
  },
];

export const WORKING_PRINCIPLES: WorkingPrinciple[] = [
  {
    title: 'Semantic Foundations',
    description:
      'Every interface starts with clean HTML landmarks, logical heading order, and native browser controls before adding custom JavaScript.',
  },
  {
    title: 'Measured Performance',
    description:
      'I keep client bundles lean, favor server rendering where it helps, and test Core Web Vitals on real mobile hardware.',
  },
  {
    title: 'Calm Collaboration',
    description:
      'Clear written updates, small pull requests, and close partnership with designers so edge cases are settled early.',
  },
];

/* --------------------------------------------------------------------------
   6. BLOG POSTS (Structured for easy migration to Sanity or Contentful)
   To connect a headless CMS later, fetch posts inside getBlogPosts() and
   map your CMS response into the BlogPost interface defined above.
   -------------------------------------------------------------------------- */

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-accessible-tables',
    slug: 'designing-accessible-tables-without-extra-libraries',
    title: 'Designing Accessible Tables Without Extra Libraries',
    publishedAt: '2026-11-14',
    updatedAt: '2026-11-14',
    dateShort: 'Nov 14, 2026',
    dateLong: 'November 14, 2026',
    readTimeMinutes: 6,
    readTime: '6 min read',
    category: 'Accessibility',
    excerpt:
      'How semantic table markup, sticky headers, and simple keyboard focus management handle 90% of real-world data views without adding kilobytes of dependencies.',
    author: {
      name: 'Abdul Wahab',
      role: 'Frontend Developer',
    },
    seo: {
      metaTitle: 'Designing Accessible Tables Without Extra Libraries Abdul Wahab',
      metaDescription:
        'Learn how semantic HTML tables, scope attributes, tabular-nums, and simple keyboard scrolling replace heavy grid dependencies.',
    },
    nextTitle: 'Why I Prefer Server Components',
    nextSlug: 'why-i-prefer-server-components-for-content-heavy-sites',
    blocks: [
      {
        type: 'lead',
        text: 'When teams need to render financial records, user directories, or billing history, the first instinct is often to reach for a heavy grid library. Yet most product tables only need sorting, clean alignment, and reliable screen-reader support.',
      },
      {
        type: 'paragraph',
        text: 'Native HTML tables already give assistive technologies a complete map of rows, columns, and headers provided we avoid replacing <table> elements with nested <div> grids. Keeping the underlying semantics intact saves hundreds of lines of ARIA wiring.',
      },
      {
        type: 'heading',
        text: 'Start with explicit scope and captions',
      },
      {
        type: 'paragraph',
        text: 'Every column header should carry scope="col", and numeric columns should use tabular-nums so values line up vertically when scanning down a column. Adding a concise <caption> gives screen-reader users context before they step into the first cell.',
      },
      {
        type: 'code',
        text: `<table>
  <caption>Monthly expenses for October 2026</caption>
  <thead>
    <tr>
      <th scope="col">Date</th>
      <th scope="col">Description</th>
      <th scope="col" class="text-right">Amount</th>
    </tr>
  </thead>
</table>`,
      },
      {
        type: 'heading',
        text: 'Handle horizontal overflow gracefully',
      },
      {
        type: 'paragraph',
        text: 'On narrow viewports, wrapping the table in a container with overflow-x-auto and tabindex="0" lets keyboard users scroll wide tables without breaking the page layout. Combine this with generous cell padding so rows remain easy to scan.',
      },
      {
        type: 'takeaway',
        title: 'Key takeaway',
        text: 'Before installing a third-party table package, check whether native semantic HTML, CSS Grid, and a 30-line sorting hook cover your requirements. Your bundle size and accessibility audit will thank you.',
      },
    ],
  },
  {
    id: 'post-server-components',
    slug: 'why-i-prefer-server-components-for-content-heavy-sites',
    title: 'Why I Prefer Server Components for Content-Heavy Sites',
    publishedAt: '2026-10-02',
    updatedAt: '2026-10-02',
    dateShort: 'Oct 02, 2026',
    dateLong: 'October 2, 2026',
    readTimeMinutes: 5,
    readTime: '5 min read',
    category: 'Next.js',
    excerpt:
      'Keeping markdown parsing, syntax highlighting, and data fetching on the server reduces client JavaScript and makes reading experiences noticeably snappier.',
    author: {
      name: 'Abdul Wahab',
      role: 'Frontend Developer',
    },
    seo: {
      metaTitle: 'Why I Prefer Server Components for Content-Heavy Sites Abdul Wahab',
      metaDescription:
        'Keeping markdown parsing and syntax highlighting on the server reduces client JavaScript and improves reading performance.',
    },
    nextTitle: 'Type-Safe Form Validation',
    nextSlug: 'type-safe-form-validation-with-minimal-runtime-overhead',
    blocks: [
      {
        type: 'lead',
        text: 'Documentation hubs, editorial essays, and product marketing pages spend most of their lifecycle rendering static or semi-static text. Shipping a large JavaScript runtime just to render paragraphs and code blocks hurts low-powered devices first.',
      },
      {
        type: 'paragraph',
        text: 'React Server Components draw a clear boundary between reading and interactivity. Markdown parsers, date formatters, and syntax highlighters stay strictly on the server, while small client islands handle search inputs or copy-to-clipboard buttons.',
      },
      {
        type: 'heading',
        text: 'Isolate interactive leaves instead of wrapping whole pages',
      },
      {
        type: 'paragraph',
        text: 'A common pitfall when adopting Next.js App Router is placing "use client" at the top of a layout shell. Moving interactive controls like theme switches, filter tabs, or copy buttons into tiny leaf components preserves zero-bundle static rendering for everything around them.',
      },
      {
        type: 'code',
        text: `// Keep the article layout on the server
export default async function ArticlePage({ slug }: { slug: string }) {
  const post = await getCompiledArticle(slug);
  return (
    <article className="max-w-prose mx-auto">
      <h1>{post.title}</h1>
      <CopyLinkButton slug={slug} />
      {post.content}
    </article>
  );
}`,
      },
      {
        type: 'takeaway',
        title: 'Key takeaway',
        text: 'Treat client-side JavaScript as an intentional budget. When your markdown toolchain never reaches the browser, Time to First Byte and Largest Contentful Paint stay predictably fast.',
      },
    ],
  },
  {
    id: 'post-form-validation',
    slug: 'type-safe-form-validation-with-minimal-runtime-overhead',
    title: 'Type-Safe Form Validation with Minimal Runtime Overhead',
    publishedAt: '2026-08-19',
    updatedAt: '2026-08-19',
    dateShort: 'Aug 19, 2026',
    dateLong: 'August 19, 2026',
    readTimeMinutes: 7,
    readTime: '7 min read',
    category: 'TypeScript',
    excerpt:
      'A practical pattern for sharing validation schemas between Next.js server actions and client inputs while keeping error messages clear and accessible.',
    author: {
      name: 'Abdul Wahab',
      role: 'Frontend Developer',
    },
    seo: {
      metaTitle: 'Type-Safe Form Validation with Minimal Runtime Overhead Abdul Wahab',
      metaDescription:
        'Share lightweight TypeScript validation between server actions and client inputs with accessible aria-describedby error messages.',
    },
    nextTitle: 'Keeping CSS Maintainable',
    nextSlug: 'keeping-css-maintainable-in-long-lived-react-codebases',
    blocks: [
      {
        type: 'lead',
        text: 'Forms are where user trust is won or lost. Nothing frustrates someone more than filling out five fields only to receive a vague "Invalid input" banner after a round trip.',
      },
      {
        type: 'paragraph',
        text: 'By modeling validation rules as pure TypeScript functions that return structured field-level error maps, you can run the exact same checks immediately on blur in the browser and again before mutating data on the server.',
      },
      {
        type: 'heading',
        text: 'Bind error messages directly with aria-describedby',
      },
      {
        type: 'paragraph',
        text: 'Visual red borders alone fail screen-reader users and people with color vision deficiency. Always pair an invalid field with aria-invalid="true" and link its specific corrective hint via aria-describedby.',
      },
      {
        type: 'code',
        text: `export function validateContact(input: ContactInput) {
  const errors: Partial<Record<keyof ContactInput, string>> = {};
  if (!input.name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(input.email)) {
    errors.email = "Enter a valid email address.";
  }
  return errors;
}`,
      },
      {
        type: 'takeaway',
        title: 'Key takeaway',
        text: 'Small, pure validation functions give you end-to-end TypeScript inference, zero bundle bloat, and deterministic error states that assistive technologies announce reliably.',
      },
    ],
  },
  {
    id: 'post-maintainable-css',
    slug: 'keeping-css-maintainable-in-long-lived-react-codebases',
    title: 'Keeping CSS Maintainable in Long-Lived React Codebases',
    publishedAt: '2026-07-04',
    updatedAt: '2026-07-04',
    dateShort: 'Jul 04, 2026',
    dateLong: 'July 4, 2026',
    readTimeMinutes: 4,
    readTime: '4 min read',
    category: 'CSS',
    excerpt:
      'Lessons learned from migrating a four-year-old SaaS dashboard to strict design tokens and predictable spacing scales.',
    author: {
      name: 'Abdul Wahab',
      role: 'Frontend Developer',
    },
    seo: {
      metaTitle: 'Keeping CSS Maintainable in Long-Lived React Codebases Abdul Wahab',
      metaDescription:
        'How role-based design tokens and consistent spacing scales keep CSS clean across years of React product iteration.',
    },
    nextTitle: 'Designing Accessible Tables',
    nextSlug: 'designing-accessible-tables-without-extra-libraries',
    blocks: [
      {
        type: 'lead',
        text: 'Over several years of feature work, stylesheets rarely break all at once they erode through one-off hex codes, arbitrary pixel margins, and overrides that nobody dares delete.',
      },
      {
        type: 'paragraph',
        text: 'During a recent migration of a multi-team SaaS workspace, our biggest win did not come from switching tools. It came from reducing our spacing and surface tokens to a small, named vocabulary everyone could memorize.',
      },
      {
        type: 'heading',
        text: 'Name tokens by role, not appearance',
      },
      {
        type: 'paragraph',
        text: 'When colors are named surface-card or border-subtle rather than light-gray-200, engineers immediately know where each token belongs. Updating contrast or adding a dark theme later becomes a single-file change.',
      },
      {
        type: 'code',
        text: `:root {
  --theme-canvas: #faf8ff;
  --theme-surface-card: #ffffff;
  --theme-border: #c4c6d2;
  --theme-gutter-md: 16px;
  --theme-gutter-lg: 24px;
}`,
      },
      {
        type: 'takeaway',
        title: 'Key takeaway',
        text: 'Constraints breed consistency. A disciplined token scale removes hundreds of tiny layout debates during code review and keeps interfaces visually cohesive as teams grow.',
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   7. CMS-FRIENDLY DATA ACCESSORS
   Replace these helpers with Sanity/Contentful client calls when ready.
   -------------------------------------------------------------------------- */

export function getHomeProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.featuredOnHome !== false);
}

export function getProjectBySlug(slug: string): ProjectItem {
  return PROJECTS.find((project) => project.id === slug) ?? PROJECTS[0];
}

export function getAllProjects(): ProjectItem[] {
  return PROJECTS;
}

export function getBlogPosts(category?: string): BlogPost[] {
  if (!category || category === 'All') {
    return BLOG_POSTS;
  }
  return BLOG_POSTS.filter((post) => post.category === category);
}

export function getBlogCategories(): string[] {
  const unique = Array.from(new Set(BLOG_POSTS.map((post) => post.category)));
  return ['All', ...unique];
}

export function getBlogPostBySlug(slug: string): BlogPost {
  return BLOG_POSTS.find((post) => post.slug === slug) ?? BLOG_POSTS[0];
}
