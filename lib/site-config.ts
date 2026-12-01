/** Trimmed logo asset dimensions (`public/logo.png`) */
export const logoDimensions = { width: 660, height: 502 } as const;

export const siteConfig = {
  name: "Marspanel",
  tagline: "Software engineering for a connected world",
  description:
    "Marspanel builds custom software, cloud platforms, and applied AI automation for founders, corporate organizations, and public institutions.",
  url: "https://marspanel.app",
  ctaLabel: "Start a project",
  registration: {
    rcNumber: "RC 10035991",
    entityType: "Corporate Affairs Commission (CAC) Registered",
  },
  contact: {
    email: "saheedsuleiman4955@gmail.com",
    phone: "+2349065344402",
    address: null as string | null,
  },
  copyrightStartYear: 2026,
  social: {
    linkedin: null as string | null,
    x: null as string | null,
    github: null as string | null,
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  legalNav: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
} as const;

export type ServiceSlug =
  | "software-web"
  | "it-cloud"
  | "products-training"
  | "ai-automation"
  | "digital-marketing"
  | "infrastructure"
  | "partnerships-ip";

export type ServiceIconKey =
  | "code"
  | "cloud"
  | "rocket"
  | "brain"
  | "megaphone"
  | "hardDrives"
  | "handshake";

export type Service = {
  slug: ServiceSlug;
  icon: ServiceIconKey;
  title: string;
  summary: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "software-web",
    icon: "code",
    title: "Core Software & Web Development",
    summary:
      "End-to-end engineering for web, mobile, and desktop, from interface design to system architecture.",
    bullets: [
      "Web design and full-stack development",
      "Mobile and desktop application programming",
      "UI/UX design and custom digital product engineering",
      "System architecture for scale and reliability",
    ],
  },
  {
    slug: "it-cloud",
    icon: "cloud",
    title: "IT Consulting, Cloud & Digital Solutions",
    summary:
      "Strategic technology guidance, secure cloud operations, and integrated digital platforms.",
    bullets: [
      "Information technology consulting",
      "Cloud computing and database management",
      "Cybersecurity and API integration",
      "Technical support and system maintenance",
    ],
  },
  {
    slug: "products-training",
    icon: "rocket",
    title: "Digital Products, Platforms & Training",
    summary:
      "Build, license, and grow proprietary software, from SaaS platforms to engineering education.",
    bullets: [
      "SaaS, web platforms, and e-commerce solutions",
      "Product design, deployment, and monetization",
      "Software licensing and capacity building",
      "Training in software engineering and web technologies",
    ],
  },
  {
    slug: "ai-automation",
    icon: "brain",
    title: "Artificial Intelligence, Data & Automation",
    summary:
      "Practical AI and data pipelines that streamline decisions and automate core operations.",
    bullets: [
      "Machine learning and data analytics",
      "Workflow and business process automation",
      "Research, development, and deployment of AI tools",
      "Institution-ready data solutions",
    ],
  },
  {
    slug: "digital-marketing",
    icon: "megaphone",
    title: "Digital Marketing, Branding & Content",
    summary:
      "Visibility and brand identity that match the engineering quality of your product.",
    bullets: [
      "SEO and digital marketing strategy",
      "Brand identity and visual design",
      "Social media management",
      "Digital content creation and distribution",
    ],
  },
  {
    slug: "infrastructure",
    icon: "hardDrives",
    title: "Domain, Hosting & Infrastructure",
    summary:
      "Reliable operational foundations covering domains, hosting, servers, and cloud deployment.",
    bullets: [
      "Web hosting and domain registration",
      "Server administration and monitoring",
      "Cloud infrastructure deployment",
      "Ongoing platform operations",
    ],
  },
  {
    slug: "partnerships-ip",
    icon: "handshake",
    title: "Partnerships, IP & Tech Ventures",
    summary:
      "Collaborate, protect, and commercialize technology assets across local and global markets.",
    bullets: [
      "Joint ventures and technology partnerships",
      "Licensing of software and digital IP",
      "Patents, copyrights, and trademarks",
      "International technology collaborations",
    ],
  },
];

export const ancillaryClause =
  "We also undertake activities incidental or conducive to the attainment of our core corporate objects.";
