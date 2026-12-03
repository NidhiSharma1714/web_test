"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { mainNav, site } from "@/config/site";
import { services } from "@/data/services";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = useCallback(() => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 150);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg transition focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || megaOpen ? "border-b border-white/10 bg-navy-950/80 shadow-lg shadow-black/10 backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <div className="container flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) =>
                item.mega ? (
                  <li key={item.href} className="relative" onMouseEnter={openMega} onMouseLeave={scheduleClose}>
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="services-mega"
                      onClick={() => setMegaOpen((o) => !o)}
                      className={cn(
                        "flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition",
                        isActive(item.href) || megaOpen ? "text-white" : "text-slate-300 hover:text-white",
                      )}
                    >
                      {item.label}
                      <ChevronDown className={cn("h-4 w-4 transition-transform", megaOpen && "rotate-180")} aria-hidden="true" />
                    </button>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition",
                        isActive(item.href) ? "text-white" : "text-slate-300 hover:text-white",
                      )}
                    >
                      {item.label}
                      {isActive(item.href) && <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand-gradient" />}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className={cn(buttonClass("primary"), "hidden whitespace-nowrap sm:inline-flex")}>
              Get a Free Consultation
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white xl:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Services mega-menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id="services-mega"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onMouseEnter={openMega}
              onMouseLeave={scheduleClose}
              className="absolute inset-x-0 top-full hidden xl:block"
            >
              <div className="container pt-2">
                <div className="grid grid-cols-[1fr_320px] overflow-hidden rounded-3xl border border-white/10 bg-navy-950/95 shadow-2xl backdrop-blur-xl">
                  <ul className="grid grid-cols-2 gap-1 p-5">
                    {services.map((s) => (
                      <li key={s.id}>
                        <Link
                          href={`/services#${s.id}`}
                          onClick={() => setMegaOpen(false)}
                          className="group flex gap-4 rounded-2xl p-4 transition hover:bg-white/5 focus-visible:bg-white/5"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient-soft text-brand-cyan ring-1 ring-white/10">
                            <Icon name={s.icon} className="h-5 w-5" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-white">{s.title}</span>
                            <span className="mt-0.5 block text-sm text-slate-400">{s.short}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-blue/30 via-brand-indigo/25 to-brand-violet/40 p-7">
                    <div>
                      <span className="eyebrow border-white/20 bg-white/10 text-white">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> New
                      </span>
                      <p className="mt-4 font-display text-xl font-semibold text-white">AI & Generative AI Solutions</p>
                      <p className="mt-2 text-sm text-slate-200">
                        Agents, RAG assistants and ML models that go to production — and stay there.
                      </p>
                    </div>
                    <Link
                      href="/ai-solutions"
                      onClick={() => setMegaOpen(false)}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:gap-3"
                    >
                      Explore AI solutions <ArrowRight className="h-4 w-4 transition-all" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} isActive={isActive} />
    </>
  );
}

function MobileMenu({ open, onClose, isActive }: { open: boolean; onClose: () => void; isActive: (href: string) => boolean | undefined }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("button, a");
    first?.focus();

    // Keep keyboard focus inside the open panel.
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !panelRef.current) return;
      const els = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!els.length) return;
      const firstEl = els[0];
      const lastEl = els[els.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", trap);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <motion.div
            className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="dark-surface absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-navy-950 px-6 pb-8 pt-5 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-8 flex-1">
              <ul className="space-y-1">
                <li>
                  <Link href="/" className={cn("block rounded-xl px-3 py-3 text-lg font-medium", isActive("/") ? "bg-white/10" : "hover:bg-white/5")}>
                    Home
                  </Link>
                </li>
                {mainNav.map((item) =>
                  item.mega ? (
                    <li key={item.href}>
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        onClick={() => setServicesOpen((o) => !o)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-lg font-medium hover:bg-white/5"
                      >
                        {item.label}
                        <ChevronDown className={cn("h-5 w-5 transition-transform", servicesOpen && "rotate-180")} aria-hidden="true" />
                      </button>
                      {servicesOpen && (
                        <ul className="mb-2 ml-3 space-y-0.5 border-l border-white/10 pl-3">
                          <li>
                            <Link href="/services" className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:text-white">
                              All services
                            </Link>
                          </li>
                          {services.map((s) => (
                            <li key={s.id}>
                              <Link href={`/services#${s.id}`} onClick={onClose} className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:text-white">
                                {s.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn("block rounded-xl px-3 py-3 text-lg font-medium", isActive(item.href) ? "bg-white/10" : "hover:bg-white/5")}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
                <li>
                  <Link href="/contact" className="block rounded-xl px-3 py-3 text-lg font-medium hover:bg-white/5">
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="mt-8 space-y-4">
              <Link href="/contact" className={cn(buttonClass("primary", "lg"), "w-full")}>
                Get a Free Consultation
              </Link>
              <p className="text-center text-sm text-slate-400">
                or email{" "}
                <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
                  {site.email}
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
