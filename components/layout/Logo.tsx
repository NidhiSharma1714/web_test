import Link from "next/link";
import { site } from "@/config/site";

/** Placeholder wordmark — replace the SVG mark with your real logo (see README). */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className ?? ""}`} aria-label={`${site.name} — home`}>
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="55%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="10" fill="url(#logo-g)" />
        <path d="M10 26V10l16 16V10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="26" cy="10" r="2.6" fill="#22d3ee" />
      </svg>
      <span className="whitespace-nowrap font-display text-lg font-bold tracking-tight text-white">
        NexaVerse<span className="hidden font-medium text-slate-400 sm:inline"> Technologies</span>
      </span>
    </Link>
  );
}
