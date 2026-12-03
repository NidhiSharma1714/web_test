import type { IconName } from "@/components/ui/Icon";

export const aiCapabilities: { id: string; icon: IconName; title: string; text: string; points: string[] }[] = [
  {
    id: "genai",
    icon: "Sparkles",
    title: "Generative AI & LLM Applications",
    text: "Copilots, content engines and document workflows built on leading foundation models — or fine-tuned open models running in your own cloud.",
    points: ["Model selection & fine-tuning", "Prompt & evaluation engineering", "Private, compliant deployments"],
  },
  {
    id: "agents",
    icon: "Bot",
    title: "AI Agents & Automation",
    text: "Agents that plan, call your APIs and complete multi-step tasks — with approval checkpoints wherever the stakes are high.",
    points: ["Tool-using agent workflows", "Multi-agent orchestration", "Human-in-the-loop controls"],
  },
  {
    id: "rag",
    icon: "MessagesSquare",
    title: "RAG Chatbots & Knowledge Assistants",
    text: "Assistants that answer from your documents, systems and policies — and cite the exact source every time.",
    points: ["Hybrid search & re-ranking", "Access-aware retrieval", "Answer quality dashboards"],
  },
  {
    id: "ml",
    icon: "Brain",
    title: "Machine Learning & Predictive Analytics",
    text: "Forecasting, scoring and recommendation models deployed with MLOps so they stay accurate as your data shifts.",
    points: ["Demand & revenue forecasting", "Risk & churn scoring", "Automated retraining & drift alerts"],
  },
  {
    id: "vision",
    icon: "Eye",
    title: "Computer Vision",
    text: "Detection, segmentation and OCR models that run in the cloud or at the edge, at production line speed.",
    points: ["Visual quality inspection", "Intelligent document processing", "Video analytics"],
  },
  {
    id: "strategy",
    icon: "Target",
    title: "AI Strategy & Readiness",
    text: "Find the use cases worth funding, assess data readiness and build the business case before you build the model.",
    points: ["Use-case discovery workshops", "Data readiness audits", "ROI modelling"],
  },
];

export const aiRoadmap = [
  { phase: "Weeks 1–2", title: "Discovery sprint", text: "Pinpoint high-value use cases, audit data and agree success metrics with stakeholders." },
  { phase: "Weeks 3–6", title: "Proof of value", text: "A working prototype on your real data, scored against an evaluation set — not a slide deck." },
  { phase: "Weeks 7–14", title: "Production build", text: "Integrations, security, guardrails, monitoring and a UI your users will adopt." },
  { phase: "Ongoing", title: "Scale & optimise", text: "Expand to new teams, tune cost and latency, and retrain as your data evolves." },
];

export const responsibleAi: { icon: IconName; title: string; text: string }[] = [
  { icon: "Lock", title: "Privacy by design", text: "Your data never trains third-party models. PII is redacted and deployments can stay entirely within your cloud." },
  { icon: "Scale", title: "Fairness & bias testing", text: "Models are tested across user groups before launch and monitored afterwards." },
  { icon: "Search", title: "Explainability", text: "Every answer cites its sources, and every prediction comes with the factors behind it." },
  { icon: "ShieldCheck", title: "Governance & compliance", text: "Aligned with the EU AI Act, NIST AI RMF and ISO 42001, with full audit trails." },
];

export const aiStack = ["OpenAI", "Anthropic Claude", "Azure OpenAI", "AWS Bedrock", "Google Vertex AI", "Llama", "Mistral", "LangGraph", "LlamaIndex", "Pinecone", "pgvector", "PyTorch", "Hugging Face", "MLflow"];

export const aiStats = [
  { value: 120, suffix: "+", label: "AI solutions in production" },
  { value: 6, suffix: " wks", label: "Typical time to proof of value" },
  { value: 45, suffix: "%", label: "Avg. process time saved" },
];
