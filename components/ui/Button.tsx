import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-brand-gradient text-white shadow-[0_10px_30px_-10px_rgba(99,102,241,.8)] hover:shadow-[0_14px_36px_-10px_rgba(139,92,246,.9)] hover:-translate-y-0.5",
  secondary: "border border-slate-300 bg-white text-ink hover:border-brand-indigo hover:text-brand-indigo",
  ghost: "border border-white/20 bg-white/5 text-white backdrop-blur hover:bg-white/10",
  light: "bg-white text-navy-900 hover:bg-slate-100",
};

export const buttonClass = (variant: Variant = "primary", size: "md" | "lg" = "md") =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300",
    size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm",
    styles[variant],
  );

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(buttonClass(variant, size), "group", className)}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
    </Link>
  );
}
