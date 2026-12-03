export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: "AI & ML" | "Web & Mobile" | "Cloud & DevOps" | "Data & Analytics";
  summary: string;
  metrics: { value: string; label: string }[];
  challenge: string;
  solution: string[];
  results: string[];
  stack: string[];
  duration: string;
  gradient: string;
  quote?: { text: string; name: string; role: string };
};

export const caseStudyCategories = ["All", "AI & ML", "Web & Mobile", "Cloud & DevOps", "Data & Analytics"] as const;

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-claims-triage-insurance",
    title: "AI claims triage cuts settlement time by 64%",
    client: "Crestview Insurance",
    industry: "Insurance",
    category: "AI & ML",
    summary: "An LLM-powered triage engine that reads claim documents, flags fraud signals and routes simple claims to straight-through processing.",
    metrics: [
      { value: "64%", label: "Faster settlements" },
      { value: "41%", label: "Claims auto-processed" },
      { value: "$3.2M", label: "Annual savings" },
    ],
    challenge:
      "Adjusters spent most of their day reading PDFs, photos and emails to decide which claims needed attention. Backlogs spiked after every storm season and customer satisfaction suffered.",
    solution: [
      "Document AI pipeline extracting 60+ fields from claim forms, invoices and photos",
      "Fraud-signal model combining historic outcomes with LLM reasoning, with explanations for every flag",
      "Human-in-the-loop review screens so adjusters approve, correct and continuously train the system",
      "Deployed in the client's Azure tenant with full audit logging",
    ],
    results: ["Average settlement time from 11 days to 4", "41% of low-complexity claims processed straight through", "Adjuster capacity up 2.3× during peak season"],
    stack: ["Azure OpenAI", "Python", "LangGraph", "Azure Functions", "React"],
    duration: "5 months",
    gradient: "from-blue-500 via-indigo-500 to-violet-600",
    quote: { text: "We processed our busiest quarter without adding headcount.", name: "Priya Raman", role: "VP Operations" },
  },
  {
    slug: "clinical-knowledge-assistant",
    title: "Clinical knowledge assistant answers in seconds, with citations",
    client: "Northwind Health",
    industry: "Healthcare",
    category: "AI & ML",
    summary: "A HIPAA-aligned RAG assistant that lets clinicians query 40,000 pages of policies and protocols in plain language.",
    metrics: [
      { value: "82%", label: "Staff adoption" },
      { value: "9 sec", label: "Avg. answer time" },
      { value: "96%", label: "Citation accuracy" },
    ],
    challenge: "Clinicians wasted 30+ minutes per shift searching intranet folders for up-to-date protocols, and outdated copies created compliance risk.",
    solution: [
      "Ingestion pipeline that versions every policy and retires superseded documents automatically",
      "Hybrid semantic + keyword retrieval with re-ranking tuned on clinician queries",
      "Answers always cite the source paragraph; low-confidence questions route to the policy team",
      "SSO, role-based access and PHI redaction built in",
    ],
    results: ["Search time per question down from 12 minutes to 9 seconds", "Policy-related incident reports down 28%", "Rolled out to 14 hospitals in 10 weeks"],
    stack: ["AWS Bedrock", "OpenSearch", "TypeScript", "Next.js", "Terraform"],
    duration: "4 months",
    gradient: "from-cyan-500 via-blue-500 to-indigo-600",
  },
  {
    slug: "omnichannel-retail-platform",
    title: "Headless commerce platform lifts conversion 38%",
    client: "Lumen Retail",
    industry: "Retail & eCommerce",
    category: "Web & Mobile",
    summary: "A headless storefront and native apps sharing one design system, rebuilt for speed and personalisation.",
    metrics: [
      { value: "38%", label: "Higher conversion" },
      { value: "1.1s", label: "Largest contentful paint" },
      { value: "4.8★", label: "App store rating" },
    ],
    challenge: "A monolithic storefront took 6 seconds to load on mobile, campaigns needed developer help to launch and the apps were rated 2.9 stars.",
    solution: [
      "Next.js storefront on a headless commerce engine with edge caching",
      "Shared design system powering web, iOS and Android",
      "AI product recommendations trained on browsing and purchase history",
      "Visual page builder so marketing launches campaigns without tickets",
    ],
    results: ["Mobile conversion up 38% year on year", "Campaign launch time from 2 weeks to same day", "App rating from 2.9 to 4.8 stars"],
    stack: ["Next.js", "React Native", "Commercetools", "Vercel", "Algolia"],
    duration: "7 months",
    gradient: "from-violet-500 via-fuchsia-500 to-pink-500",
  },
  {
    slug: "logistics-cloud-modernisation",
    title: "Cloud modernisation for a 24/7 logistics network",
    client: "Brightline Logistics",
    industry: "Logistics",
    category: "Cloud & DevOps",
    summary: "Migrating a route-planning monolith to Kubernetes microservices with zero downtime during peak shipping season.",
    metrics: [
      { value: "99.99%", label: "Uptime" },
      { value: "34%", label: "Lower cloud cost" },
      { value: "8×", label: "More frequent releases" },
    ],
    challenge: "Quarterly releases, weekend outages and an on-prem data centre lease ending in nine months.",
    solution: [
      "Strangler-pattern migration of 40 modules to containerised services on EKS",
      "Infrastructure as code with Terraform and automated environment provisioning",
      "Observability stack with SLO-based alerting",
      "FinOps dashboards and rightsizing automation",
    ],
    results: ["Migration completed two months before the lease deadline", "Mean time to recovery from 3 hours to 11 minutes", "Infrastructure spend down 34%"],
    stack: ["AWS EKS", "Terraform", "Go", "Kafka", "Grafana"],
    duration: "8 months",
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
  },
  {
    slug: "bank-data-platform",
    title: "Real-time data platform for a digital bank",
    client: "Altura Bank",
    industry: "Banking & Finance",
    category: "Data & Analytics",
    summary: "A governed lakehouse delivering real-time risk dashboards and a foundation for credit-scoring models.",
    metrics: [
      { value: "15 min", label: "Data freshness (was 24h)" },
      { value: "120+", label: "Self-serve dashboards" },
      { value: "22%", label: "Lower default rate" },
    ],
    challenge: "Risk and finance teams reconciled spreadsheets from nine systems, and regulators were asking for faster, auditable reporting.",
    solution: [
      "Streaming ingestion from core banking, cards and CRM into a Databricks lakehouse",
      "dbt-modelled semantic layer with lineage and data-quality tests",
      "Credit-risk model retrained weekly with drift monitoring",
      "Role-based access controls aligned to regulatory requirements",
    ],
    results: ["Regulatory reports produced in hours rather than weeks", "Loan default rate down 22% after model launch", "Finance close shortened by 3 days"],
    stack: ["Databricks", "dbt", "Kafka", "Power BI", "MLflow"],
    duration: "6 months",
    gradient: "from-indigo-500 via-blue-600 to-sky-500",
  },
  {
    slug: "manufacturing-vision-inspection",
    title: "Vision inspection catches defects humans miss",
    client: "Helio Energy",
    industry: "Manufacturing",
    category: "AI & ML",
    summary: "Edge-deployed computer vision that inspects solar panels on the line at 120 units per minute.",
    metrics: [
      { value: "99.2%", label: "Defect detection" },
      { value: "57%", label: "Less scrap" },
      { value: "5 mo", label: "Payback period" },
    ],
    challenge: "Manual inspection missed micro-cracks, causing costly warranty returns, and could not keep pace with a new high-speed line.",
    solution: [
      "Custom-trained segmentation model for 14 defect classes",
      "Edge inference on industrial GPUs with under 40ms latency",
      "Operator dashboard with defect heatmaps and shift reports",
      "Active-learning loop that improves the model from operator feedback",
    ],
    results: ["Warranty returns down 61%", "Scrap reduced 57% through earlier detection", "Full payback within five months"],
    stack: ["PyTorch", "NVIDIA Jetson", "ONNX", "FastAPI", "Grafana"],
    duration: "5 months",
    gradient: "from-amber-500 via-orange-500 to-rose-500",
  },
  {
    slug: "edtech-learning-app",
    title: "Adaptive learning app reaches 1M learners",
    client: "Summit EdTech",
    industry: "Education",
    category: "Web & Mobile",
    summary: "A cross-platform learning app with AI-generated practice questions that adapt to each student.",
    metrics: [
      { value: "1M+", label: "Active learners" },
      { value: "27%", label: "Better test scores" },
      { value: "3×", label: "Daily engagement" },
    ],
    challenge: "One-size-fits-all lessons led to high drop-off, and the content team could not write enough practice material.",
    solution: [
      "Flutter app with offline mode for low-connectivity regions",
      "LLM question generator with teacher review workflow",
      "Mastery model that adapts difficulty per learner",
      "Teacher dashboards highlighting students who need help",
    ],
    results: ["Grew from 80k to 1M learners in 14 months", "Average assessment scores up 27%", "Content production 10× faster"],
    stack: ["Flutter", "Firebase", "OpenAI", "Python", "BigQuery"],
    duration: "6 months",
    gradient: "from-sky-500 via-indigo-500 to-purple-600",
  },
  {
    slug: "supply-chain-forecasting",
    title: "Demand forecasting trims inventory by $8M",
    client: "Kestrel Foods",
    industry: "Retail & eCommerce",
    category: "Data & Analytics",
    summary: "ML demand forecasting across 6,000 SKUs and 300 stores, connected directly to replenishment.",
    metrics: [
      { value: "$8M", label: "Inventory reduction" },
      { value: "31%", label: "Less food waste" },
      { value: "94%", label: "Forecast accuracy" },
    ],
    challenge: "Spreadsheet forecasts ignored weather, promotions and local events, causing both stock-outs and spoilage.",
    solution: [
      "Unified data model combining sales, promotions, weather and events",
      "Gradient-boosted forecasting models per store-SKU cluster",
      "Automated replenishment suggestions inside the existing ERP",
      "Explainability views so planners see why a forecast changed",
    ],
    results: ["Working capital in inventory down $8M", "Fresh-food waste reduced 31%", "Stock-outs down 45% on top sellers"],
    stack: ["Snowflake", "Python", "LightGBM", "Airflow", "Tableau"],
    duration: "4 months",
    gradient: "from-lime-500 via-emerald-500 to-teal-600",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
