export const site = {
  name: "NexaVerse Technologies",
  shortName: "NexaVerse",
  tagline: "Engineering intelligent software for ambitious businesses",
  description:
    "NexaVerse Technologies builds custom software, cloud platforms and production-grade AI — from generative AI and RAG assistants to data platforms — for teams that need results, not experiments.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.nexaverse.example",
  email: "hello@nexaverse.example",
  phone: "+1 (415) 555-0142",
  phoneHref: "+14155550142",
  address: "350 Mission Street, Suite 1200, San Francisco, CA 94105",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "X", href: "https://x.com/" },
    { label: "GitHub", href: "https://github.com/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
  ],
};

export type NavLink = { label: string; href: string };

export const mainNav: (NavLink & { mega?: boolean })[] = [
  { label: "Services", href: "/services", mega: true },
  { label: "AI Solutions", href: "/ai-solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
  { label: "Careers", href: "/careers" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Custom Software", href: "/services#software" },
      { label: "Web & Mobile Apps", href: "/services#web-mobile" },
      { label: "Cloud & DevOps", href: "/services#cloud-devops" },
      { label: "Data Engineering", href: "/services#data" },
      { label: "Cybersecurity", href: "/services#cybersecurity" },
    ],
  },
  {
    title: "AI Solutions",
    links: [
      { label: "Generative AI & LLM Apps", href: "/ai-solutions#genai" },
      { label: "AI Agents", href: "/ai-solutions#agents" },
      { label: "RAG Chatbots", href: "/ai-solutions#rag" },
      { label: "Computer Vision", href: "/ai-solutions#vision" },
      { label: "Responsible AI", href: "/ai-solutions#responsible-ai" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Industries", href: "/industries" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
