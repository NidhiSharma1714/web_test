import type { IconName } from "@/components/ui/Icon";

export const missionVision = [
  {
    icon: "Rocket" as IconName,
    title: "Our mission",
    text: "To help ambitious organisations turn technology — and now AI — into measurable business results, delivered by people who care about the outcome as much as the code.",
  },
  {
    icon: "Globe2" as IconName,
    title: "Our vision",
    text: "A world where every company, not just the tech giants, can build intelligent software that makes work more human.",
  },
];

export const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "Target", title: "Outcomes over output", text: "We measure success by the KPIs we move, not the hours we bill." },
  { icon: "HeartHandshake", title: "Radical candour", text: "We say what we think — kindly, early and with evidence." },
  { icon: "Sparkles", title: "Craft & curiosity", text: "We sweat the details and keep learning, especially in a fast-moving field." },
  { icon: "Users", title: "One team", text: "Clients, designers and engineers solve problems together, without silos." },
];

export const milestones = [
  { year: "2012", title: "Founded in San Francisco", text: "Three engineers start building web platforms for local startups." },
  { year: "2015", title: "Mobile & cloud practices", text: "Launched dedicated mobile and AWS teams as client products scale." },
  { year: "2018", title: "Global delivery", text: "Opened delivery centres in Bengaluru and Lisbon, passing 200 engineers." },
  { year: "2020", title: "Data & ML practice", text: "First production machine-learning models for banking and retail clients." },
  { year: "2023", title: "Generative AI lab", text: "Dedicated GenAI lab and our first LLM assistants in regulated industries." },
  { year: "2026", title: "120+ AI solutions live", text: "500+ specialists across four continents, with AI in most new engagements." },
];

/** Placeholder team. Replace names, roles and add photos in /public/team (see README). */
export const team = [
  { name: "Alex Morgan", role: "Chief Executive Officer", initials: "AM" },
  { name: "Aisha Verma", role: "Head of AI Engineering", initials: "AV" },
  { name: "James Carter", role: "Chief Technology Officer", initials: "JC" },
  { name: "Maya Thompson", role: "Design Director", initials: "MT" },
  { name: "Elena Petrova", role: "Cloud Practice Lead", initials: "EP" },
  { name: "Rahul Mehta", role: "Principal ML Engineer", initials: "RM" },
  { name: "Grace Kim", role: "VP Client Success", initials: "GK" },
  { name: "Tomás Silva", role: "Head of Delivery, Europe", initials: "TS" },
];

export const culture = [
  { title: "Quarterly hack weeks", text: "Ship anything — some of our best client accelerators started here.", icon: "Zap" as IconName, span: "md:col-span-2" },
  { title: "Learning budget", text: "$2,000 a year for courses and conferences.", icon: "GraduationCap" as IconName, span: "" },
  { title: "Remote-first", text: "Work where you do your best work.", icon: "Globe2" as IconName, span: "" },
  { title: "Community days", text: "Two paid days a year to volunteer.", icon: "HeartHandshake" as IconName, span: "" },
  { title: "Annual offsite", text: "The whole company, together, once a year.", icon: "Coffee" as IconName, span: "md:col-span-2" },
];

/** Placeholder partner names — swap for official partner badges you are licensed to show. */
export const partners = ["AWS Partner", "Microsoft Solutions Partner", "Google Cloud Partner", "Databricks Partner", "Snowflake Partner", "ISO 27001 Certified"];
