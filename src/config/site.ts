/**
 * PATHIXO SITE CONFIGURATION
 * Single source of truth for company identity, verified contact info, and reusable event metadata.
 */

export interface PublicProduct {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  key_features: string[];
  destination_url: string | null;
  badge_text: string | null;
  launch_status: string;
  display_order: number;
}

export interface ProductVisualConfig {
  logoLight: string;
  logoDark: string;
  categoryLabel: string;
  domainLabel?: string;
  ctaLabel: string;
}

export const PRODUCT_VISUALS: Record<string, ProductVisualConfig> = {
  vakxo: {
    logoLight: "/assets/images/vakxo-logo.png",
    logoDark: "/assets/images/vakxo-logo.png",
    categoryLabel: "AI Developer Agent",
    domainLabel: "vakxo.pathixo.com",
    ctaLabel: "Explore Vakxo",
  },
  "kroc-pdf": {
    logoLight: "/assets/images/krocpdf-logo.png",
    logoDark: "/assets/images/krocpdf-logo.png",
    categoryLabel: "Private Document Suite",
    domainLabel: "krocpdf.app",
    ctaLabel: "Open krocPDF",
  },
  "custom-engineering": {
    logoLight: "/assets/images/pathixo-logo-navy.png",
    logoDark: "/assets/images/pathixo-logo-white.png",
    categoryLabel: "Bespoke Engineering",
    domainLabel: "pathixo.com",
    ctaLabel: "Discuss a Project",
  },
  default: {
    logoLight: "/assets/images/pathixo-logo-navy.png",
    logoDark: "/assets/images/pathixo-logo-white.png",
    categoryLabel: "Pathixo Platform",
    ctaLabel: "Learn More",
  },
};

export const FALLBACK_PRODUCTS: PublicProduct[] = [
  {
    id: "fallback-vakxo",
    slug: "vakxo",
    name: "Vakxo",
    tagline: "Your Dev Environment Obeys Your Voice",
    description:
      "Voice-native, local-first autonomous desktop AI developer agent. Speaks intent, writes code, navigates IDEs, and ships tasks.",
    key_features: [
      "Voice-driven workflows",
      "Local-first privacy",
      "IDE & terminal control",
    ],
    destination_url: "https://vakxo.pathixo.com/",
    badge_text: "Live Product",
    launch_status: "live",
    display_order: 1,
  },
  {
    id: "fallback-krocpdf",
    slug: "kroc-pdf",
    name: "krocPDF",
    tagline: "Every Document Tool You Need, Pure & Private",
    description:
      "Convert, merge, and organize documents directly on-device in seconds with zero document retention.",
    key_features: [
      "On-device processing",
      "OCR & extraction",
      "Zero tracking policy",
    ],
    destination_url: "https://www.krocpdf.app",
    badge_text: "Live Web App",
    launch_status: "live",
    display_order: 2,
  },
  {
    id: "fallback-engineering",
    slug: "custom-engineering",
    name: "Custom Product Engineering",
    tagline: "From Vision to Production-Grade Scalable Software",
    description:
      "Full-lifecycle engineering for businesses and founders—AI systems, high-scale web platforms, mobile apps, and cloud backends.",
    key_features: [
      "Bespoke AI systems",
      "Web & mobile platforms",
      "Cloud architecture",
    ],
    destination_url: null,
    badge_text: "Book a Consultation",
    launch_status: "live",
    display_order: 3,
  },
];

export const siteConfig = {
  company: {
    legalName: "PATHIXO PRIVATE LIMITED",
    brandName: "PATHIXO",
    tagline: "We Build Intelligent Products. We Engineer Business Solutions.",
    subTagline: "From Ideas to Intelligent Digital Products.",
    description:
      "Pathixo is an AI-first technology and product engineering company that builds intelligent proprietary digital products and customized technology solutions for visionary businesses.",
    website: "https://pathixo.com/",
    email: "founder@pathixo.com",
    gmailComposeUrl:
      "https://mail.google.com/mail/?view=cm&fs=1&to=founder@pathixo.com&su=Inquiry%20from%20Pathixo%20Showcase&body=Hello%20Pathixo%20Team,%0A%0AI%20connected%20with%20you%20at%20your%20event%20showcase%20and%20would%20like%20to%20learn%20more%20about%20your%20products%20and%20services.",
    phone: "+91 9711015569",
    displayPhone: "+91 97110 15569",
    offices: "Greater Noida • New Delhi • Howrah",
    linkedIn: "https://www.linkedin.com/company/pathixopvtltd/",
    instagram: "https://www.instagram.com/pathixopvtltd/?utm_source=qr&r=nametag",
    facebook: "https://www.facebook.com/profile.php?id=61596111725576",
  },
  products: {
    vakxo: {
      id: "vakxo",
      name: "Vakxo",
      status: "Building Vakxo",
      tagline: "Voice-Native, Local-First Autonomous Desktop AI Dev Agent",
      description:
        "Listens to spoken commands, writes code, navigates IDEs, runs terminal commands, and controls desktop workflows.",
      website: "https://vakxo.pathixo.com/",
      metrics: [
        { label: "FASTER DEV CYCLES", value: "3x" },
        { label: "CONTEXT SWITCHES", value: "0" },
        { label: "AVG TASK COMPLETION", value: "38s" },
      ],
      badges: ["VOICE ACTIVE", "AUTONOMOUS", "DESKTOP CONTROL", "PR MERGED"],
    },
    krocPDF: {
      id: "kroc-pdf",
      name: "krocPDF",
      status: "Document Suite",
      tagline: "Every Document Tool You Need, Pure & Private",
      description:
        "Convert, merge, and organize your documents in seconds right on your device. 100% private, free, and secure.",
      website: "https://www.krocpdf.app",
    },
  },
  expo: {
    eventName: process.env.NEXT_PUBLIC_EVENT_NAME || "Pathixo Live Showcase",
    venue: process.env.NEXT_PUBLIC_EVENT_LOCATION || "Interactive Product Booth",
    dates: "2026",
    booth: process.env.NEXT_PUBLIC_EVENT_LOCATION || "Pathixo Product Pavilion",
    campaignId: process.env.NEXT_PUBLIC_CAMPAIGN_ID || "pathixo_expo_2026",
  },
  navigation: [
    { label: "Products", href: "#products" },
    { label: "Services", href: "#services" },
    { label: "Our Approach", href: "#approach" },
    { label: "Why Us", href: "#why-pathixo" },
    { label: "Lucky Draw", href: "/spin" },
  ],
  services: [
    {
      id: "web-development",
      title: "Web Engineering",
      tagline: "High-Performance Modern Web Platforms",
      description:
        "Ultra-fast Next.js, React, and full-stack web applications engineered for speed, conversion, and global scale.",
      icon: "Globe",
    },
    {
      id: "mobile-development",
      title: "Mobile Development",
      tagline: "Native & Cross-Platform Mobile Apps",
      description:
        "Polished iOS and Android applications with native performance, fluid micro-interactions, and offline resilience.",
      icon: "Smartphone",
    },
    {
      id: "ai-solutions",
      title: "AI & Intelligent Systems",
      tagline: "Autonomous Agents & Custom LLM Workflows",
      description:
        "End-to-end AI integration, document intelligence, custom model fine-tuning, and task automation pipelines.",
      icon: "Sparkles",
    },
    {
      id: "cloud-solutions",
      title: "Cloud Infrastructure",
      tagline: "Resilient Microservices & DevOps",
      description:
        "Automated CI/CD pipelines, container orchestration, Kubernetes, serverless backends, and fault-tolerant architecture.",
      icon: "Cloud",
    },
    {
      id: "backend-api",
      title: "Backend & API Systems",
      tagline: "Robust APIs & Scalable Databases",
      description:
        "Secure, low-latency REST and GraphQL APIs, optimized database design, and real-time event streaming systems.",
      icon: "Server",
    },
  ],
  whyUs: [
    {
      title: "Enterprise-Grade Security",
      description:
        "Zero-trust architecture, strict row-level security, encrypted sessions, and rigorous automated testing across every layer.",
    },
    {
      title: "Fast & Reliable Delivery",
      description:
        "Milestone-driven engineering sprints with real deployed increments. No unnecessary delays or ambiguous timelines.",
    },
    {
      title: "Architecture-First Mindset",
      description:
        "We don't just write code; we design resilient systems that handle sudden traffic spikes and grow with your business.",
    },
    {
      title: "Direct Engineering Access",
      description:
        "Collaborate directly with senior architects and product engineers dedicated to your technical success.",
    },
  ],
};
