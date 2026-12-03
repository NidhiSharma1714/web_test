import type { IconName } from "@/components/ui/Icon";

export const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "HeartPulse", title: "Health & wellbeing", text: "Comprehensive medical, dental and mental-health cover for you and your family." },
  { icon: "Globe2", title: "Remote-first", text: "Work from home, a hub office or anywhere in your country's time zone." },
  { icon: "GraduationCap", title: "Learning budget", text: "$2,000 a year plus paid certification time for every team member." },
  { icon: "Coffee", title: "Real time off", text: "25 days' leave, plus your birthday and a company-wide winter break." },
  { icon: "Rocket", title: "Career paths", text: "Transparent levels, twice-yearly reviews and both IC and management tracks." },
  { icon: "Sparkles", title: "Cutting-edge work", text: "Ship production AI for well-known brands, not internal prototypes." },
];

export type Job = {
  id: string;
  title: string;
  department: "Engineering" | "AI & Data" | "Design" | "Delivery" | "Sales";
  location: string;
  type: "Full-time" | "Contract";
  experience: string;
  summary: string;
};

export const jobDepartments = ["All", "Engineering", "AI & Data", "Design", "Delivery", "Sales"] as const;

export const jobs: Job[] = [
  { id: "sr-ml-engineer", title: "Senior Machine Learning Engineer", department: "AI & Data", location: "Remote · US", type: "Full-time", experience: "5+ years", summary: "Design, ship and monitor LLM and ML systems for clients in finance and healthcare." },
  { id: "genai-engineer", title: "Generative AI Engineer", department: "AI & Data", location: "Bengaluru · Hybrid", type: "Full-time", experience: "3+ years", summary: "Build RAG pipelines, agent workflows and evaluation harnesses on modern LLM stacks." },
  { id: "data-engineer", title: "Data Engineer", department: "AI & Data", location: "Lisbon · Hybrid", type: "Full-time", experience: "3+ years", summary: "Own streaming and batch pipelines on Databricks and Snowflake for enterprise clients." },
  { id: "sr-fullstack", title: "Senior Full-Stack Engineer (TypeScript)", department: "Engineering", location: "Remote · EU", type: "Full-time", experience: "5+ years", summary: "Lead development of Next.js and Node.js platforms used by millions of people." },
  { id: "mobile-engineer", title: "Mobile Engineer (React Native)", department: "Engineering", location: "Remote · India", type: "Full-time", experience: "3+ years", summary: "Craft polished cross-platform apps with offline support and great performance." },
  { id: "devops-engineer", title: "DevOps / Platform Engineer", department: "Engineering", location: "San Francisco · Hybrid", type: "Full-time", experience: "4+ years", summary: "Automate cloud infrastructure with Terraform and Kubernetes across AWS and Azure." },
  { id: "product-designer", title: "Senior Product Designer", department: "Design", location: "Remote · Global", type: "Full-time", experience: "5+ years", summary: "Lead research-driven design for AI-powered products, from discovery to design system." },
  { id: "delivery-manager", title: "Technical Delivery Manager", department: "Delivery", location: "London · Hybrid", type: "Full-time", experience: "6+ years", summary: "Run multi-team engagements, keeping clients delighted and projects on budget." },
  { id: "solutions-consultant", title: "AI Solutions Consultant", department: "Sales", location: "New York · Hybrid", type: "Full-time", experience: "5+ years", summary: "Shape AI opportunities with enterprise clients and translate them into winning proposals." },
  { id: "qa-automation", title: "QA Automation Engineer", department: "Engineering", location: "Remote · India", type: "Contract", experience: "3+ years", summary: "Build Playwright and Appium suites that let teams release daily with confidence." },
];

export const hiringSteps = [
  { title: "Apply", text: "Send your CV — no cover letter needed." },
  { title: "Intro call", text: "30 minutes with a recruiter about you and the role." },
  { title: "Skills session", text: "A practical, paid exercise or pairing session — no trick puzzles." },
  { title: "Meet the team", text: "Talk to future teammates and ask anything." },
  { title: "Offer", text: "Decision within 48 hours of your final interview." },
];
