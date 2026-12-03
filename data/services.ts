import type { IconName } from "@/components/ui/Icon";

export type Service = {
  id: string;
  title: string;
  short: string;
  icon: IconName;
  summary: string;
  offerings: string[];
  outcomes: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    id: "software",
    title: "Custom Software Development",
    short: "Software that fits how your business actually runs.",
    icon: "Code2",
    summary:
      "We design and build bespoke platforms, internal tools and SaaS products around your workflows — not the other way round. Clean architecture, automated tests and documented hand-offs mean the code stays an asset long after launch.",
    offerings: ["Product discovery & MVPs", "Enterprise platforms & portals", "Legacy modernisation", "API & systems integration"],
    outcomes: ["Launch an MVP in 10–12 weeks", "Cut manual processing time by up to 60%"],
    stack: ["TypeScript", "Node.js", ".NET", "Java", "Python", "Go"],
  },
  {
    id: "web-mobile",
    title: "Web & Mobile Apps",
    short: "Fast, accessible experiences on every screen.",
    icon: "Smartphone",
    summary:
      "From high-traffic web apps to native and cross-platform mobile products, we ship interfaces that load fast, convert well and score high on accessibility — backed by analytics so you know what is working.",
    offerings: ["Progressive web apps", "iOS & Android (native)", "React Native & Flutter", "Headless commerce"],
    outcomes: ["Core Web Vitals in the green", "4.7★ average app-store rating across launches"],
    stack: ["Next.js", "React", "Swift", "Kotlin", "Flutter", "React Native"],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    short: "Infrastructure that scales up and costs down.",
    icon: "Cloud",
    summary:
      "We migrate, containerise and automate so your teams release daily with confidence. Infrastructure as code, observability and FinOps practices keep environments reproducible and bills predictable.",
    offerings: ["Cloud migration (AWS, Azure, GCP)", "Kubernetes & serverless", "CI/CD pipelines", "FinOps & cost optimisation"],
    outcomes: ["Release frequency up 8×", "Average 32% reduction in cloud spend"],
    stack: ["AWS", "Azure", "GCP", "Terraform", "Kubernetes", "GitHub Actions"],
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    short: "Research-led design people enjoy using.",
    icon: "Palette",
    summary:
      "Our designers pair user research with measurable goals. We prototype early, test with real users and hand developers a living design system — so what ships looks and feels exactly like what was approved.",
    offerings: ["User research & journey mapping", "Design systems", "Interactive prototyping", "Accessibility audits (WCAG 2.2)"],
    outcomes: ["Task completion rates up 35%", "Design-to-dev hand-off time halved"],
    stack: ["Figma", "Storybook", "Maze", "Hotjar"],
  },
  {
    id: "data",
    title: "Data Engineering & Analytics",
    short: "Turn scattered data into decisions.",
    icon: "Database",
    summary:
      "We build modern data platforms — reliable pipelines, governed warehouses and self-serve dashboards — that give every team one trusted version of the numbers and a foundation ready for AI.",
    offerings: ["Data lakes & warehouses", "ETL / ELT pipelines", "BI dashboards", "Data governance & quality"],
    outcomes: ["Reporting cycles from days to minutes", "One source of truth across departments"],
    stack: ["Snowflake", "Databricks", "dbt", "Airflow", "Power BI", "Looker"],
  },
  {
    id: "qa",
    title: "Quality Assurance & Testing",
    short: "Release with confidence, every time.",
    icon: "TestTubeDiagonal",
    summary:
      "Automated test suites, performance testing and security checks woven into your pipeline catch defects before customers do — and free your engineers from manual regression cycles.",
    offerings: ["Test automation frameworks", "Performance & load testing", "Mobile device testing", "QA as a service"],
    outcomes: ["Production defects down 70%", "Regression cycles from 5 days to 4 hours"],
    stack: ["Playwright", "Cypress", "Appium", "k6", "JMeter"],
  },
  {
    id: "consulting",
    title: "Technology Consulting",
    short: "A clear roadmap before a single line of code.",
    icon: "Target",
    summary:
      "Senior architects and strategists assess your systems, prioritise opportunities and build a costed roadmap. You get candid advice on what to build, buy or retire — and a partner to deliver it.",
    offerings: ["Digital transformation strategy", "Architecture reviews", "Vendor & build-vs-buy assessments", "Fractional CTO"],
    outcomes: ["Roadmaps tied to measurable KPIs", "Typical payback within 12 months"],
    stack: ["TOGAF", "Wardley mapping", "DORA metrics"],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    short: "Security built in, not bolted on.",
    icon: "ShieldCheck",
    summary:
      "We harden applications and cloud estates, run penetration tests and help you reach SOC 2, ISO 27001 and HIPAA readiness — with practical fixes your engineers can actually implement.",
    offerings: ["Penetration testing", "Cloud security posture", "DevSecOps", "Compliance readiness"],
    outcomes: ["Critical vulnerabilities closed in days, not quarters", "Audit-ready evidence trails"],
    stack: ["OWASP", "Snyk", "Wiz", "Vault", "SIEM"],
  },
];

export const engagementModels = [
  {
    title: "Fixed-Scope Project",
    icon: "Target" as IconName,
    best: "Well-defined requirements",
    description: "Agreed scope, timeline and price. Ideal for MVPs, migrations and clearly specified builds.",
    points: ["Fixed budget & milestones", "Weekly demos", "Warranty period included"],
  },
  {
    title: "Dedicated Team",
    icon: "Users" as IconName,
    best: "Long-term product development",
    description: "A cross-functional squad that works as an extension of your company, scaling up or down as needs change.",
    points: ["Hand-picked engineers", "Your processes & tools", "Scale with 2 weeks' notice"],
  },
  {
    title: "Time & Materials",
    icon: "Workflow" as IconName,
    best: "Evolving scope",
    description: "Pay for the time spent, with full transparency. Perfect when priorities shift as you learn.",
    points: ["Flexible scope", "Transparent timesheets", "Monthly budget caps"],
  },
];

export const serviceFaqs = [
  {
    q: "How quickly can a project start?",
    a: "Most engagements kick off within two weeks of signing. For dedicated teams we usually present matched engineer profiles within five business days.",
  },
  {
    q: "Who owns the intellectual property?",
    a: "You do. All source code, designs and documentation are assigned to you on payment, and everything lives in repositories you control from day one.",
  },
  {
    q: "How do you keep projects on budget?",
    a: "We estimate in small increments, report burn-down weekly and flag risks early. Fixed-scope projects carry a guaranteed price; time-and-materials work runs against agreed monthly caps.",
  },
  {
    q: "Can you work with our in-house team?",
    a: "Absolutely. Many clients use us to add specialist skills — AI, DevOps, QA — alongside their own engineers, using their tools, rituals and code standards.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes a warranty period. After that, flexible support plans cover monitoring, security patches and continuous improvement with agreed response times.",
  },
];
