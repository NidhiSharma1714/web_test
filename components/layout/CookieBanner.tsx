"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";
import { useEffect, useState } from "react";

const KEY = "nexa-cookie-consent";

/**
 * Positioned to stay clear of the chat widget (see the layout contract in globals.css):
 *  - < lg: pinned under the header, far from the widget's bottom-right launcher and teaser bubbles
 *  - >= lg: bottom-left, starting right of the back-to-top button and stopping before --chat-teaser-zone
 */
export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        const t = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(t);
      }
    } catch {
      /* storage blocked: don't nag */
    }
  }, []);

  const decide = (value: "accepted" | "essential") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    setVisible(false);
  };

  return (
    <div className="pointer-events-none fixed inset-x-4 top-[calc(var(--header-h)+8px)] z-40 lg:inset-x-auto lg:bottom-6 lg:left-24 lg:top-auto lg:w-[min(600px,calc(100vw-6rem-var(--chat-teaser-zone)))]">
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="pointer-events-auto"
        >
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-lift backdrop-blur lg:flex-row lg:items-center">
            <Cookie className="hidden h-8 w-8 shrink-0 text-brand-indigo lg:block" aria-hidden="true" />
            <p className="text-sm text-slate-600">
              We use cookies to improve your experience and measure site performance.{" "}
              <Link href="/contact" className="font-medium text-brand-indigo underline underline-offset-2">
                Privacy questions?
              </Link>
            </p>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => decide("essential")} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
                Essential only
              </button>
              <button type="button" onClick={() => decide("accepted")} className="rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-white">
                Accept all
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </div>
  );
}
