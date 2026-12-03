import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  className,
  as: H = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">{title}</H>
      {text && <p className="mt-5 text-lg leading-relaxed text-slate-600 [.section-dark_&]:text-slate-300">{text}</p>}
    </Reveal>
  );
}
