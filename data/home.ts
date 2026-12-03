import type { IconName } from "@/components/ui/Icon";

/** Placeholder client wordmarks. Swap for real logo files (see README → "Content to replace"). */
export const clients = [
  "Northwind Health",
  "Altura Bank",
  "Brightline Logistics",
  "Helio Energy",
  "Lumen Retail",
  "Crestview Insurance",
  "Orbital Media",
  "Kestrel Foods",
  "Verdant Labs",
  "Summit EdTech",
];

export const stats = [
  { value: 14, suffix: "+", label: "Years engineering software" },
  { value: 650, suffix: "+", label: "Projects delivered" },
  { value: 120, suffix: "+", label: "AI solutions in production" },
  { value: 97, suffix: "%", label: "Client retention rate" },
];

export const aiSpotlight = {
  title: "Generative AI that earns its place in production",
  body: "We take AI beyond the demo: grounded in your data, governed by your policies and measured against business KPIs from week one.",
  points: [
    { icon: "Bot" as IconName, title: "AI agents", text: "Autonomous workflows that research, decide and act across your tools." },
    { icon: "FileSearch" as IconName, title: "RAG assistants", text: "Answers cited from your own documents — no hallucinated guesses." },
    { icon: "Eye" as IconName, title: "Computer vision", text: "Inspection, counting and document capture at production speed." },
    { icon: "LineChart" as IconName, title: "Predictive ML", text: "Forecasts and risk scores that plug straight into decisions." },
  ],
};

export const processSteps = [
  { step: "01", title: "Discover", text: "Workshops, stakeholder interviews and a technical audit turn ideas into a prioritised, costed backlog." },
  { step: "02", title: "Design", text: "Architecture and UX are prototyped and validated with real users before heavy build begins." },
  { step: "03", title: "Build", text: "Two-week sprints with demos, automated tests and CI/CD — you see working software every fortnight." },
  { step: "04", title: "Launch", text: "Zero-downtime releases, performance hardening and hand-off documentation your team can own." },
  { step: "05", title: "Evolve", text: "Monitoring, analytics and continuous improvement so the product keeps getting better after go-live." },
];

export const testimonials = [
  {
    quote:
      "NexaVerse replaced a six-week manual claims review with an AI triage flow our adjusters actually trust. We processed our busiest quarter without adding headcount.",
    name: "Priya Raman",
    role: "VP Operations",
    company: "Crestview Insurance",
  },
  {
    quote:
      "They challenged our assumptions in discovery and saved us from building two features nobody needed. The platform launched on time and under budget.",
    name: "Daniel Okafor",
    role: "Chief Product Officer",
    company: "Brightline Logistics",
  },
  {
    quote:
      "Their dedicated team feels like part of ours. Release frequency went from monthly to daily, and our cloud bill dropped by a third.",
    name: "Sofia Lindqvist",
    role: "CTO",
    company: "Lumen Retail",
  },
  {
    quote:
      "The RAG assistant they built answers clinician questions from 40,000 policy pages with citations. Adoption passed 80% in the first month.",
    name: "Dr. Marcus Chen",
    role: "Director of Clinical Informatics",
    company: "Northwind Health",
  },
];
