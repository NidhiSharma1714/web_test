import { ButtonLink } from "@/components/ui/Button";
import { GradientOrbs } from "@/components/ui/NeuralNetwork";

export default function NotFound() {
  return (
    <section className="section-dark flex min-h-[70vh] items-center pt-32">
      <GradientOrbs />
      <div className="container relative text-center">
        <p className="font-display text-7xl font-bold text-gradient">404</p>
        <h1 className="mt-4 text-3xl font-bold">This page took a wrong turn</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-300">The page you&rsquo;re looking for has moved or never existed. Let&rsquo;s get you back on track.</p>
        <div className="mt-8 flex justify-center gap-4">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
