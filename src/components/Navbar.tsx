"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const NAV_LINKS = [
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "skills", label: "MY WORK", href: "#skills" },
  { id: "certificates", label: "CERTIFICATES", href: "#certificates" },
  { id: "vision", label: "VISION", href: "#vision" },
  { id: "contact", label: "CONTACT", href: "#contact" },
];

interface NavbarProps {
  visible?: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function Navbar({
  visible = true,
  soundEnabled,
  onToggleSound,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Section-synced progress bar (0..1 of viewport width)
  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const syncScrollAndProgress = useCallback(() => {
    const scrollY = window.scrollY;
    setScrolled(scrollY > 24);

    const triggerY = window.innerHeight * 0.38;
    const sectionIds = ["hero", ...NAV_LINKS.map((l) => l.id)];

    // 1. Determine active section matching screen
    let current = "";
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY && rect.bottom > triggerY) {
        current = id === "hero" ? "" : id;
        break;
      }
    }
    if (!current) {
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id === "hero" ? "" : id;
        }
      }
    }
    setActiveSection(current);

    // 2. Compute smooth progress line aligned to nav item right edges
    const vw = Math.max(1, window.innerWidth);
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const anchors: { id: string; anchorY: number; navRatio: number }[] = [];
    for (const link of NAV_LINKS) {
      const secEl = document.getElementById(link.id);
      const navEl = navLinkRefs.current[link.id];
      if (!secEl || !navEl) continue;

      const secTop = secEl.getBoundingClientRect().top + scrollY;
      const navRect = navEl.getBoundingClientRect();
      if (navRect.width > 0) {
        anchors.push({
          id: link.id,
          anchorY: Math.max(0, secTop - triggerY),
          navRatio: Math.min(1, navRect.right / vw),
        });
      }
    }

    if (anchors.length === 0) {
      // Mobile fallback when desktop nav links are hidden
      rawProgress.set(Math.min(1, Math.max(0, scrollY / maxScroll)));
      return;
    }

    if (scrollY <= anchors[0].anchorY) {
      const t =
        anchors[0].anchorY > 0 ? Math.max(0, scrollY / anchors[0].anchorY) : 0;
      rawProgress.set(t * anchors[0].navRatio);
      return;
    }

    for (let i = 0; i < anchors.length - 1; i++) {
      const curr = anchors[i];
      const next = anchors[i + 1];
      if (scrollY >= curr.anchorY && scrollY <= next.anchorY) {
        const span = Math.max(1, next.anchorY - curr.anchorY);
        const t = (scrollY - curr.anchorY) / span;
        rawProgress.set(curr.navRatio + t * (next.navRatio - curr.navRatio));
        return;
      }
    }

    const last = anchors[anchors.length - 1];
    const remaining = Math.max(1, maxScroll - last.anchorY);
    const t = Math.min(1, Math.max(0, (scrollY - last.anchorY) / remaining));
    rawProgress.set(last.navRatio + t * (1 - last.navRatio));
  }, [rawProgress]);

  useEffect(() => {
    const id = requestAnimationFrame(syncScrollAndProgress);
    window.addEventListener("scroll", syncScrollAndProgress, { passive: true });
    window.addEventListener("resize", syncScrollAndProgress, { passive: true });

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", syncScrollAndProgress);
      window.removeEventListener("resize", syncScrollAndProgress);
    };
  }, [syncScrollAndProgress]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 w-full transition-opacity duration-700 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Section-Synced Scroll Progress Line at Top of Navbar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300"
      />

      <nav
        aria-label="Primary Navigation"
        className={`w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-white/[0.1] bg-[#05070d]/85 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl"
            : "border-white/[0.06] bg-[#05070d]/55 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between px-5 py-3.5 sm:px-10 lg:px-[120px]">
          {/* Left: Name */}
          <a
            href="#hero"
            className="group flex items-center text-white focus:outline-none"
          >
            <span className="font-display text-sm font-semibold tracking-[0.22em] text-slate-100 transition-colors group-hover:text-white">
              {PERSONAL_INFO.displayName.toUpperCase()}
            </span>
          </a>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden items-center gap-1 md:flex lg:gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    navLinkRefs.current[item.id] = el;
                  }}
                  href={item.href}
                  onClick={() => setActiveSection(item.id)}
                  className={`group relative rounded-full px-3.5 py-2 font-display text-[13px] font-medium tracking-[0.18em] transition-colors duration-200 lg:px-4 ${
                    isActive
                      ? "text-white"
                      : "text-slate-200 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavGlow"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-400/35 bg-gradient-to-r from-blue-500/20 via-cyan-500/15 to-violet-500/20 shadow-[0_0_20px_rgba(56,189,248,0.2)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 bottom-1.5 left-3.5 h-[1px] origin-left scale-x-0 bg-gradient-to-r from-cyan-400 to-blue-400 transition-transform duration-300 group-hover:scale-x-100"
                  />
                </a>
              );
            })}
          </div>

          {/* Right: Sound Toggle & Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={
                soundEnabled ? "Mute sound effects" : "Enable sound effects"
              }
              title={soundEnabled ? "Sound: On (Click to mute)" : "Sound: Muted"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-slate-200 transition-all duration-200 hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-white active:scale-95"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-cyan-300" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-slate-100 active:scale-95 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="w-full border-b border-white/10 bg-[#070b16]/95 px-6 py-4 shadow-2xl shadow-black/70 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileOpen(false);
                    }}
                    className={`rounded-xl px-4 py-3 font-display text-xs font-semibold tracking-[0.2em] transition-colors ${
                      isActive
                        ? "border border-cyan-400/30 bg-blue-500/15 text-white"
                        : "text-slate-200 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
