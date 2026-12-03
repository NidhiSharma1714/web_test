import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { IndustriesGrid } from "./IndustriesGrid";

export const metadata = buildMetadata({
  title: "Industries We Serve",
  description:
    "Domain-savvy software and AI for healthcare, finance, insurance, retail, logistics, manufacturing, energy, education and more.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumb="Industries"
        eyebrow="Industries"
        title={
          <>
            Deep domain knowledge, <span className="text-gradient">faster time to value</span>
          </>
        }
        text="We have shipped software in twelve industries, so we arrive knowing the regulations, integrations and edge cases. That means fewer surprises and results sooner."
        actions={
          <ButtonLink href="/case-studies" size="lg" variant="ghost" arrow>
            See industry case studies
          </ButtonLink>
        }
      />
      <section className="section bg-slate-50" aria-label="Industries">
        <div className="container">
          <IndustriesGrid />
        </div>
      </section>
    </>
  );
}
