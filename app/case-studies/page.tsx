import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { CaseStudyGrid } from "./CaseStudyGrid";

export const metadata = buildMetadata({
  title: "Case Studies",
  description:
    "Real projects, measurable results: AI claims triage, clinical RAG assistants, cloud modernisation, data platforms and more from NexaVerse Technologies.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumb="Case Studies"
        eyebrow="Our work"
        title={
          <>
            Proof, not promises: <span className="text-gradient">results in production</span>
          </>
        }
        text="Every project below is live and tied to a business metric our clients report on. Filter by service or industry to find work like yours."
      />
      <section className="section bg-slate-50" aria-label="Case study portfolio">
        <div className="container">
          <CaseStudyGrid />
        </div>
      </section>
    </>
  );
}
