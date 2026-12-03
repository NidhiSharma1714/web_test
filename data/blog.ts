export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Generative AI" | "Engineering" | "Cloud" | "Design" | "Strategy";
  author: { name: string; role: string };
  date: string;
  readTime: number;
  featured?: boolean;
  gradient: string;
  body: { heading?: string; text: string }[];
};

export const blogCategories = ["All", "Generative AI", "Engineering", "Cloud", "Design", "Strategy"] as const;

export const posts: BlogPost[] = [
  {
    slug: "rag-in-production-lessons",
    title: "RAG in production: 9 lessons from 40 enterprise deployments",
    excerpt:
      "Retrieval-augmented generation looks simple in a notebook. Here is what actually decides whether your assistant earns user trust at scale.",
    category: "Generative AI",
    author: { name: "Aisha Verma", role: "Head of AI Engineering" },
    date: "2026-11-18",
    readTime: 9,
    featured: true,
    gradient: "from-blue-500 via-indigo-500 to-violet-600",
    body: [
      { text: "Most retrieval-augmented generation pilots succeed. Most production rollouts struggle. The gap is rarely the model — it is everything around it: document hygiene, retrieval quality, evaluation and the experience users have when the assistant is unsure." },
      { heading: "1. Treat ingestion as a product", text: "Version every document, track its owner and retire superseded copies automatically. Stale sources are the number one cause of wrong answers we see." },
      { heading: "2. Hybrid retrieval beats pure vectors", text: "Combining keyword and semantic search, then re-ranking, consistently lifts answer accuracy by 10–20 points on real user questions — especially for product codes and policy numbers." },
      { heading: "3. Measure before you tune", text: "Build an evaluation set from real questions in week one. Without it, every prompt change is a guess." },
      { heading: "4. Make uncertainty a feature", text: "When confidence is low, say so and route to a human. Users forgive “I don’t know” far more readily than a confident hallucination." },
    ],
  },
  {
    slug: "ai-agents-where-they-work",
    title: "AI agents: where they work today, and where they still don't",
    excerpt: "A pragmatic map of agentic use cases that deliver ROI now — and the guardrails that keep them safe.",
    category: "Generative AI",
    author: { name: "Rahul Mehta", role: "Principal ML Engineer" },
    date: "2026-11-04",
    readTime: 7,
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    body: [
      { text: "Agents shine where tasks are multi-step, tool-heavy and verifiable: reconciling invoices, triaging support tickets, preparing research briefs. They struggle where success is subjective or mistakes are irreversible." },
      { heading: "Start with a narrow, checkable job", text: "The best first agent has a clear definition of done that software can verify — a reconciled ledger, a correctly routed ticket." },
      { heading: "Design the human checkpoint", text: "Put approvals where the cost of an error is highest, and log every action so reviewers can audit the agent’s reasoning." },
    ],
  },
  {
    slug: "cut-cloud-costs-without-slowing-teams",
    title: "How to cut cloud costs by 30% without slowing your teams",
    excerpt: "FinOps practices that save money while keeping developer velocity high.",
    category: "Cloud",
    author: { name: "Elena Petrova", role: "Cloud Practice Lead" },
    date: "2026-10-22",
    readTime: 6,
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    body: [
      { text: "Cost cutting usually fails because it is done to engineering teams rather than with them. The fix is visibility: give every team a live view of what their services cost." },
      { heading: "Tag everything, then automate", text: "Consistent tagging unlocks per-team showback. Pair it with automated rightsizing and scheduled shutdown of non-production environments." },
    ],
  },
  {
    slug: "design-systems-that-scale",
    title: "Design systems that scale beyond the first product",
    excerpt: "Tokens, governance and contribution models that keep multiple teams shipping consistent UI.",
    category: "Design",
    author: { name: "Maya Thompson", role: "Design Director" },
    date: "2026-10-09",
    readTime: 5,
    gradient: "from-pink-500 via-rose-500 to-orange-500",
    body: [
      { text: "A design system is a product with internal customers. Treat it that way — with a roadmap, a support channel and release notes — and adoption follows." },
      { heading: "Tokens first", text: "Colour, spacing and type tokens let brands evolve without rewriting components." },
    ],
  },
  {
    slug: "modernising-legacy-without-big-bang",
    title: "Modernising legacy systems without a big-bang rewrite",
    excerpt: "The strangler pattern in practice: how to migrate a monolith while the business keeps running.",
    category: "Engineering",
    author: { name: "James Carter", role: "Solutions Architect" },
    date: "2026-09-25",
    readTime: 8,
    gradient: "from-sky-500 via-blue-600 to-indigo-700",
    body: [
      { text: "Big-bang rewrites fail more often than they succeed. Incremental migration delivers value every quarter and keeps risk contained." },
      { heading: "Pick the seams", text: "Start with modules that change often and have clear boundaries. Route traffic through a facade so old and new can coexist." },
    ],
  },
  {
    slug: "build-vs-buy-ai",
    title: "Build vs. buy for enterprise AI: a decision framework",
    excerpt: "When an off-the-shelf copilot is enough, when you need custom AI — and how to tell the difference early.",
    category: "Strategy",
    author: { name: "Aisha Verma", role: "Head of AI Engineering" },
    date: "2026-09-10",
    readTime: 6,
    gradient: "from-indigo-500 via-violet-500 to-purple-600",
    body: [
      { text: "Buy when the workflow is generic and your data adds little advantage. Build when proprietary data, integration depth or compliance requirements are what make the solution valuable." },
    ],
  },
  {
    slug: "testing-llm-applications",
    title: "Testing LLM applications like real software",
    excerpt: "Evaluation sets, regression suites and CI gates for systems whose outputs aren’t deterministic.",
    category: "Engineering",
    author: { name: "Rahul Mehta", role: "Principal ML Engineer" },
    date: "2026-08-28",
    readTime: 7,
    gradient: "from-cyan-500 via-sky-500 to-blue-600",
    body: [
      { text: "Non-deterministic doesn’t mean untestable. Score outputs against rubrics, track metrics over time and block releases that regress." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
