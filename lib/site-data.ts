export const siteConfig = {
  name: "Kuwait Web Agency",
  shortName: "KWA",
  tagline: "Premium Web Development Studio",
  email: "hello@webagencykw.com",
  phone: "+965 0000 0000",
  whatsappNumber: "96500000000",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://web-agency.vercel.app",
  get whatsAppUrl() {
    return `https://wa.me/${this.whatsappNumber}`;
  },
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/request-project", label: "Request Project" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    slug: "business-websites",
    shortLabel: "Business Websites",
    title: "Business Websites",
    description:
      "Professional websites for Kuwait businesses that need to look established, trustworthy, and easy to contact from the very first visit.",
    benefits: [
      "Clear page structure built for enquiries",
      "Premium responsive design for mobile and desktop",
      "SEO-friendly setup for search visibility",
      "Positioning that makes your business look more credible",
    ],
    cta: "Request a Business Website",
  },
  {
    slug: "booking-systems",
    shortLabel: "Booking Systems",
    title: "Booking Systems",
    description:
      "Smooth booking experiences that reduce manual coordination, improve customer convenience, and help businesses move faster.",
    benefits: [
      "Easy appointment or reservation flow",
      "Cleaner customer experience with fewer back-and-forth messages",
      "Flexible integration with your website design",
      "Ideal for clinics, salons, services, and consultation-based businesses",
    ],
    cta: "Request a Booking System",
  },
  {
    slug: "custom-websites",
    shortLabel: "Custom Builds",
    title: "Custom Websites",
    description:
      "Tailored digital experiences for businesses that need something more distinctive, more strategic, and more aligned with their brand.",
    benefits: [
      "Custom visuals and interactions",
      "Flexible structure for specific business goals",
      "Scalable architecture using Next.js",
      "Built to stand apart from standard templates",
    ],
    cta: "Start a Custom Build",
  },
  {
    slug: "admin-dashboards",
    shortLabel: "Dashboards",
    title: "Admin Dashboards",
    description:
      "Private operational interfaces that help you manage leads, bookings, content, and internal workflows more efficiently.",
    benefits: [
      "Clean dashboard UI for daily use",
      "Lead and operations visibility in one place",
      "Status tracking and workflow controls",
      "Designed for speed, clarity, and reduced admin work",
    ],
    cta: "Add a Dashboard",
  },
  {
    slug: "e-commerce-stores",
    shortLabel: "E-commerce",
    title: "E-commerce Stores",
    description:
      "Online stores that feel polished, easy to buy from, and built to support growth without looking generic.",
    benefits: [
      "Premium storefront experience",
      "Clear product browsing and checkout flow",
      "Built to support online payments",
      "Designed to convert more shoppers into buyers",
    ],
    cta: "Build an Online Store",
  },
  {
    slug: "website-redesign",
    shortLabel: "Redesigns",
    title: "Website Redesign",
    description:
      "Modern redesigns for businesses stuck with outdated websites that no longer reflect the quality of their service.",
    benefits: [
      "Sharper first impression and more modern brand feel",
      "Better user flow and mobile usability",
      "Improved trust signals and calls to action",
      "Stronger positioning for premium clients",
    ],
    cta: "Redesign My Website",
  },
];

export const pricingPackages = [
  {
    name: "Basic",
    price: "250 KD",
    description: "A polished starter website for businesses that need a professional online presence quickly.",
    features: [
      "Core business pages",
      "Responsive premium layout",
      "Lead-focused calls to action",
      "Fast launch foundation",
    ],
  },
  {
    name: "Standard",
    price: "500-600 KD",
    description: "A stronger conversion-focused website with more depth, better structure, and elevated design.",
    features: [
      "Multi-section strategic layout",
      "Enhanced conversion flow",
      "Premium visual polish",
      "Ideal for growing businesses",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    price: "800-900 KD",
    description: "A high-end custom experience for businesses that want to stand out and feel established.",
    features: [
      "More advanced page architecture",
      "Custom design direction",
      "Higher-end interactions and details",
      "Best for ambitious brand positioning",
    ],
  },
  {
    name: "Admin Dashboard",
    price: "+150 KD",
    description: "An operational add-on for businesses that need internal visibility and workflow management.",
    features: [
      "Lead or booking management",
      "Status updates and filtering",
      "Protected internal access",
      "Designed for efficient daily use",
    ],
  },
];

export const portfolioProjects = [
  {
    category: "Luxury Clinic Website",
    title: "A premium clinic website with appointment-first UX",
    summary:
      "Designed to feel trustworthy, modern, and highly professional while guiding visitors toward booking a consultation without friction.",
    focus: "Trust-building design with service clarity",
    metricLabel: "Target impact",
    metricValue: "More qualified enquiries",
    delivery: "Business website + booking flow",
  },
  {
    category: "Restaurant Booking Platform",
    title: "A high-end booking system with better operational flow",
    summary:
      "Built for a hospitality business that needed a stronger first impression online and a smoother booking experience for customers.",
    focus: "Reducing manual coordination",
    metricLabel: "Target impact",
    metricValue: "Faster table reservations",
    delivery: "Booking system + management logic",
  },
  {
    category: "Corporate Redesign",
    title: "An outdated company website transformed into a sharper brand asset",
    summary:
      "This concept turns a dated digital presence into a modern, executive-grade website that better reflects the company behind it.",
    focus: "Visual credibility and improved messaging",
    metricLabel: "Target impact",
    metricValue: "Stronger first impressions",
    delivery: "Full redesign + content structure",
  },
];

export const testimonials = [
  {
    name: "Operations Manager, Kuwait Service Brand",
    role: "Business Website Client",
    quote:
      "The new website finally feels aligned with our real quality. Clients now comment on how professional the business looks before they even contact us.",
  },
  {
    name: "Founder, Local Booking Business",
    role: "Booking System Client",
    quote:
      "The booking flow made everything cleaner. It saved time for our team and made the customer experience feel much more premium.",
  },
  {
    name: "Director, Established Company in Kuwait",
    role: "Website Redesign Client",
    quote:
      "Our old site was holding the brand back. The redesign gave us a sharper digital presence and more confidence when sending people to the website.",
  },
];

export const trustItems = [
  {
    title: "Professional Positioning",
    description: "Design that helps your business feel more credible and more established.",
  },
  {
    title: "Built for Enquiries",
    description: "Clear calls to action and structured pages that guide people toward contact.",
  },
  {
    title: "Fast, Scalable Stack",
    description: "Next.js and Supabase architecture that is modern, flexible, and Vercel-ready.",
  },
  {
    title: "Kuwait-Focused",
    description: "Messaging and strategy tailored to how local businesses earn trust online.",
  },
];

export const homeReasons = [
  {
    title: "Strategy before decoration",
    description:
      "Every section is designed to move visitors toward clarity, trust, and action instead of just filling space.",
  },
  {
    title: "Premium details that feel intentional",
    description:
      "Spacing, motion, contrast, and typography are handled carefully so the site feels expensive rather than overdesigned.",
  },
  {
    title: "Modern code that is easy to scale",
    description:
      "We build with Next.js, Tailwind, and Supabase so the project can evolve as your business grows.",
  },
  {
    title: "Conversion-focused copy",
    description:
      "The messaging is written to help prospects understand the value quickly and feel confident reaching out.",
  },
];

export const requestBuildOptions = [
  {
    title: "Business Websites",
    description:
      "Professional websites that make your business look more established and easier to trust.",
    icon: "briefcase",
  },
  {
    title: "Booking Systems",
    description:
      "Appointment and reservation flows that reduce admin work and make it easier for customers to act.",
    icon: "calendar",
  },
  {
    title: "E-commerce Stores",
    description:
      "Modern online stores built to present products better and support smooth purchasing journeys.",
    icon: "shopping-bag",
  },
  {
    title: "Custom Web Applications",
    description:
      "Tailored systems for businesses that need more than a standard marketing website.",
    icon: "sparkles",
  },
  {
    title: "Admin Dashboards",
    description:
      "Internal dashboards for managing leads, content, bookings, operations, and visibility.",
    icon: "layout-dashboard",
  },
  {
    title: "Website Redesign",
    description:
      "Strategic redesigns that replace dated websites with a sharper, premium digital presence.",
    icon: "refresh-cw",
  },
];

export const requestFeatureOptions = [
  "Booking System",
  "Admin Dashboard",
  "Online Payments",
  "Multi-language",
];

export const requestTimelineOptions = [
  "As soon as possible",
  "2-4 weeks",
  "1-2 months",
  "Flexible",
];

export const requestBudgetOptions = [
  "250-400 KD",
  "500-700 KD",
  "800-1200 KD",
  "1200+ KD",
];

export const requestTrustPoints = [
  "Custom-built solutions",
  "Designed to get more customers",
  "Mobile-first",
  "Fast and secure",
  "Clear communication",
];
