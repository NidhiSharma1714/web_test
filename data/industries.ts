import type { IconName } from "@/components/ui/Icon";

export type Industry = {
  id: string;
  name: string;
  icon: IconName;
  group: "Regulated" | "Commerce" | "Operations" | "Public & Social";
  intro: string;
  challenges: string[];
  solutions: string[];
};

export const industryGroups = ["All", "Regulated", "Commerce", "Operations", "Public & Social"] as const;

export const industries: Industry[] = [
  {
    id: "healthcare",
    name: "Healthcare & Life Sciences",
    icon: "HeartPulse",
    group: "Regulated",
    intro: "Secure, interoperable software that gives clinicians time back and patients better access.",
    challenges: ["Fragmented EHR data", "Clinician burnout from admin work", "Strict HIPAA and GDPR obligations"],
    solutions: ["FHIR/HL7 integrations", "Clinical knowledge assistants with citations", "Telehealth & remote monitoring apps"],
  },
  {
    id: "finance",
    name: "Banking & Financial Services",
    icon: "Landmark",
    group: "Regulated",
    intro: "Digital banking, risk analytics and automation built for regulators and customers alike.",
    challenges: ["Legacy core systems", "Fraud and credit risk", "Slow regulatory reporting"],
    solutions: ["Real-time data platforms", "ML fraud & credit scoring", "Digital onboarding with e-KYC"],
  },
  {
    id: "insurance",
    name: "Insurance",
    icon: "ShieldCheck",
    group: "Regulated",
    intro: "Faster claims, sharper underwriting and self-service customers love.",
    challenges: ["Document-heavy claims", "Manual underwriting", "Rising fraud"],
    solutions: ["AI claims triage", "Underwriting copilots", "Customer self-service portals"],
  },
  {
    id: "retail",
    name: "Retail & eCommerce",
    icon: "ShoppingBag",
    group: "Commerce",
    intro: "Commerce experiences that convert, and supply chains that keep shelves full.",
    challenges: ["Slow, rigid storefronts", "Stock-outs and overstock", "Generic customer experiences"],
    solutions: ["Headless commerce", "Demand forecasting", "AI personalisation & search"],
  },
  {
    id: "fintech",
    name: "Fintech & Payments",
    icon: "Wallet",
    group: "Commerce",
    intro: "Secure, scalable products for teams moving money at internet speed.",
    challenges: ["Scaling transaction volume", "PCI-DSS compliance", "Fast-moving competition"],
    solutions: ["Event-driven payment platforms", "Compliance automation", "Mobile wallets & cards"],
  },
  {
    id: "logistics",
    name: "Logistics & Supply Chain",
    icon: "Truck",
    group: "Operations",
    intro: "Visibility and optimisation from warehouse to doorstep.",
    challenges: ["Poor shipment visibility", "Inefficient routing", "Paper-based processes"],
    solutions: ["Real-time tracking platforms", "Route optimisation", "Document AI for bills of lading"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: "Factory",
    group: "Operations",
    intro: "Smart factories with connected equipment and AI quality control.",
    challenges: ["Unplanned downtime", "Manual quality inspection", "Siloed OT and IT data"],
    solutions: ["Predictive maintenance", "Computer-vision inspection", "IIoT data platforms"],
  },
  {
    id: "energy",
    name: "Energy & Utilities",
    icon: "Zap",
    group: "Operations",
    intro: "Software for a cleaner, more resilient grid.",
    challenges: ["Ageing infrastructure", "Demand volatility", "Field workforce coordination"],
    solutions: ["Asset monitoring & analytics", "Load forecasting", "Field service mobile apps"],
  },
  {
    id: "education",
    name: "Education & EdTech",
    icon: "GraduationCap",
    group: "Public & Social",
    intro: "Learning products that adapt to every student and scale to millions.",
    challenges: ["Low engagement", "Content creation bottlenecks", "Accessibility requirements"],
    solutions: ["Adaptive learning engines", "AI content generation", "Accessible LMS platforms"],
  },
  {
    id: "travel",
    name: "Travel & Hospitality",
    icon: "Plane",
    group: "Commerce",
    intro: "Seamless booking and guest experiences across every touchpoint.",
    challenges: ["Complex inventory integrations", "Price-sensitive customers", "Peak-season traffic spikes"],
    solutions: ["Booking engines & GDS integrations", "Dynamic pricing", "AI concierge chat"],
  },
  {
    id: "real-estate",
    name: "Real Estate & PropTech",
    icon: "Building2",
    group: "Commerce",
    intro: "Digital platforms for buying, renting and managing property.",
    challenges: ["Manual lease administration", "Fragmented listings data", "Tenant communication"],
    solutions: ["Property management platforms", "Lease abstraction with AI", "Virtual tours & listings portals"],
  },
  {
    id: "agritech",
    name: "Agriculture & AgriTech",
    icon: "Sprout",
    group: "Public & Social",
    intro: "Data-driven farming for higher yields and lower inputs.",
    challenges: ["Unpredictable yields", "Limited connectivity in the field", "Resource waste"],
    solutions: ["Satellite & drone imagery analysis", "Offline-first farm apps", "Yield prediction models"],
  },
];
