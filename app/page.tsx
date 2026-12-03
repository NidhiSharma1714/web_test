import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { Stats } from "@/components/home/Stats";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { AISpotlight } from "@/components/home/AISpotlight";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { CaseStudyCarousel } from "@/components/home/CaseStudyCarousel";
import { Testimonials } from "@/components/home/Testimonials";
import { LatestBlogs } from "@/components/home/LatestBlogs";

export const metadata = {
  ...buildMetadata({
    title: "AI & Software Engineering Partner",
    description:
      "NexaVerse Technologies builds custom software, cloud platforms and production-grade generative AI that move business metrics. Book a free consultation.",
    path: "/",
  }),
  title: { absolute: "NexaVerse Technologies — AI & Software Engineering Partner" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <Stats />
      <ServicesGrid />
      <AISpotlight />
      <ProcessTimeline />
      <CaseStudyCarousel />
      <Testimonials />
      <LatestBlogs />
    </>
  );
}
