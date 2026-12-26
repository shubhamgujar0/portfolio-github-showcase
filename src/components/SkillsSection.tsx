"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Laptop,
  Terminal,
  AppWindow,
  Images,
  X,
  ExternalLink,
  ChevronDown,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Calendar,
  Sparkles,
  Plus,
} from "lucide-react";
import { LinkedinIcon } from "./BrandIcons";
import { SectionHeader } from "./SectionHeader";
import { EXPERIENCES, LAPTOP_PROJECTS } from "@/data/portfolio";
import { playNameSwipe } from "@/lib/sound";

type LaptopId = "skills" | "projects" | "workshops";
type LaptopPhase = "closed" | "opening" | "open" | "closing";

interface OriginDelta {
  dx: number;
  dy: number;
  sx: number;
  sy: number;
}

interface LaptopConfig {
  id: LaptopId;
  title: string;
  badgeColor: string;
  glowClass: string;
  floorGlow: string;
  frontEdgeGlow: string;
  seamLight: string;
  borderClass: string;
  keyGlow: string;
  icon: typeof Terminal;
}

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

const LAPTOPS: LaptopConfig[] = [
  {
    id: "skills",
    title: "Technical Skills",
    badgeColor: "text-cyan-300 border-cyan-400/40 bg-cyan-500/10",
    glowClass: "drop-shadow-[0_0_26px_rgba(34,211,238,0.28)]",
    floorGlow: "bg-cyan-400/25",
    frontEdgeGlow: "bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.95)]",
    seamLight: "bg-cyan-400/50",
    borderClass: "border-cyan-400/40",
    keyGlow: "bg-cyan-400/65 shadow-[0_0_6px_rgba(34,211,238,0.75)]",
    icon: Terminal,
  },
  {
    id: "projects",
    title: "Featured Projects",
    badgeColor: "text-purple-300 border-purple-400/40 bg-purple-500/10",
    glowClass: "drop-shadow-[0_0_26px_rgba(168,85,247,0.28)]",
    floorGlow: "bg-purple-400/25",
    frontEdgeGlow: "bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.95)]",
    seamLight: "bg-purple-400/50",
    borderClass: "border-purple-400/40",
    keyGlow: "bg-purple-400/65 shadow-[0_0_6px_rgba(168,85,247,0.75)]",
    icon: AppWindow,
  },
  {
    id: "workshops",
    title: "Workshops, Hackathons & Credentials",
    badgeColor: "text-amber-300 border-amber-400/40 bg-amber-500/10",
    glowClass: "drop-shadow-[0_0_26px_rgba(245,158,11,0.28)]",
    floorGlow: "bg-amber-400/25",
    frontEdgeGlow: "bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.95)]",
    seamLight: "bg-amber-400/50",
    borderClass: "border-amber-400/40",
    keyGlow: "bg-amber-400/65 shadow-[0_0_6px_rgba(245,158,11,0.75)]",
    icon: Images,
  },
];

const FLOW_STEPS = ["Learn", "Practice", "Build", "Repeat"];

function PythonBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <path
        fill="#3776AB"
        d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H5.8S2 6.1 2 10.6c0 4.5 3.3 4.3 3.3 4.3h2v-2.1s-.1-3.3 3.2-3.3h5.5s3.1.1 3.1-3V4.9S19.6 2 11.9 2zm-2.3 1.7a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
      />
      <path
        fill="#FFD43B"
        d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2h-4.3v-.6h6.2s3.8.4 3.8-4.1c0-4.5-3.3-4.3-3.3-4.3h-2v2.1s.1 3.3-3.2 3.3H8s-3.1-.1-3.1 3v1.6S4.4 22 12.1 22zm2.3-1.7a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
      />
    </svg>
  );
}

function HtmlBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <path fill="#E34F26" d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" />
      <path
        fill="#FFFFFF"
        d="M12 7H7.8l.3 3.2H12V7zm0 7.7-2.6-.7-.2-1.9H6.9l.3 3.7 4.8 1.3v-2.4zm0-7.7v3.2h4l-.3 3.8-3.7 1v2.4l4.8-1.3.7-7.7H12z"
      />
    </svg>
  );
}

function CssBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <path fill="#1572B6" d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" />
      <path
        fill="#FFFFFF"
        d="M7.6 7h8.8l-.3 2.3H10l.2 2h5.7l-.5 5.1-3.4 1-3.4-1-.2-2.4h2.2l.1 1.1 1.3.4 1.3-.4.2-1.9H8.1L7.6 7z"
      />
    </svg>
  );
}

function JsBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
      <path
        fill="#000000"
        d="M10.5 16.2c0 1.4-.8 2.1-2 2.1-.9 0-1.5-.4-1.8-1l1-.6c.2.3.4.5.8.5.4 0 .7-.2.7-.9v-4.6h1.3v4.5zm2.2.8c.4.6 1 1 1.9 1 1 0 1.6-.5 1.6-1.2 0-.8-.5-1.1-1.5-1.5l-.5-.2c-1-.4-1.6-.9-1.6-2 0-1 .8-1.8 2-1.8.9 0 1.5.3 1.9 1l-1 .6c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.2.6 1 .9l.5.2c1.2.5 1.9 1 1.9 2.2 0 1.3-1 2-2.4 2-1.3 0-2.2-.6-2.6-1.4l.9-.8z"
      />
    </svg>
  );
}

interface LaptopUnitProps {
  item: LaptopConfig;
  isHovered: boolean;
  isOpeningOrOpen: boolean;
  reducedMotion: boolean;
  screenRef: (el: HTMLDivElement | null) => void;
  onHoverChange: (hovered: boolean) => void;
  onOpen: () => void;
  onLidOpened: () => void;
}

function LaptopUnit({
  item,
  isHovered,
  isOpeningOrOpen,
  reducedMotion,
  screenRef,
  onHoverChange,
  onOpen,
  onLidOpened,
}: LaptopUnitProps) {
  const Icon = item.icon;

  // Closed: -32deg, Hover: -20deg, Opening/Open: 0deg
  const lidRotateX = reducedMotion
    ? 0
    : isOpeningOrOpen
    ? 0
    : isHovered
    ? -20
    : -32;

  return (
    <div
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      className="flex flex-col items-center"
    >
      {/* Laptop Visual Trigger (never shifts button away on hover) */}
      <motion.div
        onClick={onOpen}
        animate={
          reducedMotion
            ? undefined
            : isOpeningOrOpen
            ? { scale: 1.04, y: -4 }
            : isHovered
            ? { scale: 1.01, y: -4 }
            : { scale: 1, y: 0 }
        }
        transition={{ duration: 0.35, ease: EASE_CURVE }}
        className={`relative flex origin-bottom scale-[0.68] cursor-pointer flex-col items-center sm:scale-90 md:scale-[0.52] lg:scale-[0.68] xl:scale-[0.86] 2xl:scale-100 ${
          isHovered || isOpeningOrOpen ? item.glowClass : ""
        }`}
      >
        {/* Floor Shadow + Colored Glow (pointer-events-none) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 h-7 w-[410px] rounded-full bg-black/80 blur-md"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-3 h-9 w-[360px] rounded-full blur-xl transition-opacity duration-300 ${
            item.floorGlow
          } ${isHovered || isOpeningOrOpen ? "opacity-95" : "opacity-55"}`}
        />

        <div
          style={{ perspective: "1100px" }}
          className="relative z-10 flex w-[390px] justify-center"
        >
          <motion.div
            ref={screenRef}
            animate={{ rotateX: lidRotateX }}
            transition={{
              duration: isOpeningOrOpen ? 0.35 : 0.3,
              ease: EASE_CURVE,
            }}
            onAnimationComplete={() => {
              if (isOpeningOrOpen) {
                onLidOpened();
              }
            }}
            style={{
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
              width: "390px",
              height: "260px",
            }}
            className="relative"
          >
            {/* OUTER LID SHELL (Visible when closed) */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
              }}
              className={`absolute inset-0 flex flex-col items-center justify-center rounded-b-xl border-2 bg-gradient-to-b from-[#2b3950] via-[#152036] to-[#0a101d] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_16px_32px_rgba(0,0,0,0.65)] ${item.borderClass}`}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] shadow-inner">
                <Icon className="h-8 w-8 text-white" />
              </div>
              <span className="mt-3 font-mono text-xs font-semibold tracking-[0.22em] text-slate-200 uppercase">
                {item.id === "skills"
                  ? "01"
                  : item.id === "projects"
                  ? "02"
                  : "03"}
              </span>
            </div>

            {/* INNER SCREEN */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className={`absolute inset-0 rounded-t-xl border bg-gradient-to-b from-[#1e293b] via-[#0f172a] to-[#070b14] p-3 shadow-2xl ${item.borderClass}`}
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-white/10 bg-[#050814] px-5 text-center">
                <Icon className="h-10 w-10 text-slate-100" />
                <span className="mt-3 font-mono text-sm font-medium tracking-widest text-slate-200 uppercase">
                  {item.title}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Flat Trapezoid Base */}
        <div
          style={{
            width: "440px",
            height: "100px",
            clipPath: "polygon(26px 0, calc(100% - 26px) 0, 100% 100%, 0 100%)",
          }}
          className="relative -mt-[1px] flex flex-col items-center justify-between border-t border-white/20 bg-gradient-to-b from-[#253248] via-[#151e30] to-[#0b101b] px-11 pt-2.5 pb-2.5 shadow-xl"
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 right-12 left-12 h-2 blur-sm transition-opacity duration-300 ${
              item.seamLight
            } ${isHovered && !isOpeningOrOpen ? "opacity-90" : "opacity-0"}`}
          />

          <div
            className={`grid w-full max-w-[330px] grid-cols-10 gap-1 rounded bg-[#070b14]/90 p-1.5 transition-opacity duration-300 ${
              isOpeningOrOpen ? "opacity-100" : "opacity-0"
            }`}
          >
            {Array.from({ length: 30 }).map((_, kIdx) => (
              <span
                key={kIdx}
                className={`h-2 rounded-[2px] transition-all duration-300 ${
                  isOpeningOrOpen ? item.keyGlow : "bg-slate-600/80"
                }`}
              />
            ))}
          </div>

          <div
            className={`h-5 w-24 rounded border border-white/15 bg-[#0a101d] transition-opacity duration-300 ${
              isOpeningOrOpen ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            aria-hidden="true"
            className={`absolute right-10 bottom-0 left-10 h-[2.5px] rounded-full ${item.frontEdgeGlow}`}
          />
        </div>
      </motion.div>

      {/* Stationary Label & Open Button (never moves away on hover) */}
      <div className="relative z-20 mt-3 flex min-h-[88px] flex-col items-center justify-between text-center">
        <h3 className="max-w-[260px] font-display text-lg font-bold leading-snug text-white">
          {item.title}
        </h3>
        <button
          type="button"
          onClick={onOpen}
          className={`mt-2.5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-xs font-medium transition-colors hover:brightness-125 ${item.badgeColor}`}
        >
          <Laptop className="h-3.5 w-3.5" />
          <span>Open laptop</span>
        </button>
      </div>
    </div>
  );
}

interface SkillsSectionProps {
  soundEnabled?: boolean;
}

export function SkillsSection({ soundEnabled = false }: SkillsSectionProps) {
  const [mounted, setMounted] = useState(false);
  const [hoveredId, setHoveredId] = useState<LaptopId | null>(null);
  const [activeId, setActiveId] = useState<LaptopId | null>(null);
  const [phase, setPhase] = useState<LaptopPhase>("closed");
  const [originDelta, setOriginDelta] = useState<OriginDelta>({
    dx: 0,
    dy: 0,
    sx: 0.35,
    sy: 0.35,
  });

  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    null
  );
  const [expandedActivityId, setExpandedActivityId] = useState<string | null>(
    null
  );
  const [flowStep, setFlowStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const screenRefs = useRef<Record<LaptopId, HTMLDivElement | null>>({
    skills: null,
    projects: null,
    workshops: null,
  });
  const soundRef = useRef(soundEnabled);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  const computeOriginDelta = useCallback((id: LaptopId): OriginDelta => {
    const el = screenRefs.current[id];
    if (!el) return { dx: 0, dy: 0, sx: 0.35, sy: 0.35 };

    const rect = el.getBoundingClientRect();
    const targetW = Math.min(1100, window.innerWidth * 0.94);
    const targetH = window.innerHeight * 0.82;

    const screenCx = rect.left + rect.width / 2;
    const screenCy = rect.top + rect.height / 2;
    const viewCx = window.innerWidth / 2;
    const viewCy = window.innerHeight / 2;

    return {
      dx: screenCx - viewCx,
      dy: screenCy - viewCy,
      sx: Math.max(0.15, rect.width / targetW),
      sy: Math.max(0.15, rect.height / targetH),
    };
  }, []);

  const handleOpenLaptop = useCallback(
    (id: LaptopId) => {
      if (phase !== "closed") return;

      if (soundRef.current) {
        playNameSwipe(true);
      }

      setOriginDelta(computeOriginDelta(id));
      setActiveId(id);

      if (reducedMotion) {
        setPhase("open");
      } else {
        setPhase("opening");
      }
    },
    [phase, computeOriginDelta, reducedMotion]
  );

  const handleCloseLaptop = useCallback(() => {
    if (phase !== "open" && phase !== "opening") return;

    if (reducedMotion) {
      setPhase("closed");
      setActiveId(null);
      setExpandedProjectId(null);
      setExpandedActivityId(null);
    } else {
      setPhase("closing");
    }
  }, [phase, reducedMotion]);

  const handleLidOpened = useCallback(() => {
    if (phase === "opening") {
      setPhase("open");
    }
  }, [phase]);

  const handleWindowExited = useCallback(() => {
    if (phase === "closing") {
      setPhase("closed");
      setActiveId(null);
      setExpandedProjectId(null);
      setExpandedActivityId(null);
    }
  }, [phase]);

  // Listen for Navbar "MY WORK" / external open trigger
  useEffect(() => {
    const onOpenLaptopEvent = (e: Event) => {
      const custom = e as CustomEvent<LaptopId>;
      if (custom.detail) {
        handleOpenLaptop(custom.detail);
      }
    };
    window.addEventListener("sg:open-laptop", onOpenLaptopEvent);
    return () =>
      window.removeEventListener("sg:open-laptop", onOpenLaptopEvent);
  }, [handleOpenLaptop]);

  useEffect(() => {
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const id = requestAnimationFrame(() => {
      setMounted(true);
      setReducedMotion(isReduced);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Lock page scroll & hide floating photo while inside a laptop window; support Esc
  useEffect(() => {
    const isModalVisible = phase === "open" || phase === "closing";
    if (!isModalVisible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.dataset.doorRoom = "open";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseLaptop();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      delete document.body.dataset.doorRoom;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase, handleCloseLaptop]);

  // Sync "Learn -> Practice -> Build -> Repeat" highlight with flowing dot (3.2s loop)
  useEffect(() => {
    if (activeId !== "skills" || phase !== "open" || reducedMotion) return;
    const timer = setInterval(() => {
      setFlowStep((prev) => (prev + 1) % FLOW_STEPS.length);
    }, 800);
    return () => clearInterval(timer);
  }, [activeId, phase, reducedMotion]);

  const activeConfig = LAPTOPS.find((l) => l.id === activeId);
  const showPortalWindow =
    mounted && activeConfig && (phase === "open" || phase === "closing");

  return (
    <section
      id="skills"
      className="relative z-20 px-5 py-28 sm:px-10 sm:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          eyebrow="02 // Workstations"
          title="Explore My Work"
          subtitle="Open a workstation to inspect my technical skills, featured projects, or workshop highlights."
          align="center"
        />

        <div className="grid grid-cols-1 place-items-center gap-10 md:grid-cols-3 md:gap-4 lg:gap-8">
          {LAPTOPS.map((item) => {
            const isThisOpeningOrOpen =
              activeId === item.id &&
              (phase === "opening" || phase === "open");

            return (
              <LaptopUnit
                key={item.id}
                item={item}
                isHovered={hoveredId === item.id}
                isOpeningOrOpen={isThisOpeningOrOpen}
                reducedMotion={reducedMotion}
                screenRef={(el) => {
                  screenRefs.current[item.id] = el;
                }}
                onHoverChange={(h) => setHoveredId(h ? item.id : null)}
                onOpen={() => handleOpenLaptop(item.id)}
                onLidOpened={handleLidOpened}
              />
            );
          })}
        </div>
      </div>

      {/* Portal Full-Screen Window (grows from exact laptop screen position & size) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {showPortalWindow && activeConfig && (
              <motion.div
                key={activeConfig.id}
                role="dialog"
                aria-modal="true"
                aria-label={activeConfig.title}
                onClick={handleCloseLaptop}
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === "open" ? 1 : 0 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.35,
                  ease: EASE_CURVE,
                }}
                className="fixed inset-0 z-[999] flex items-center justify-center bg-[#040711]/85 p-4 backdrop-blur-md"
              >
                <motion.div
                  onClick={(e) => e.stopPropagation()}
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : {
                          x: originDelta.dx,
                          y: originDelta.dy,
                          scaleX: originDelta.sx,
                          scaleY: originDelta.sy,
                          opacity: 0.35,
                        }
                  }
                  animate={
                    phase === "open"
                      ? {
                          x: 0,
                          y: 0,
                          scaleX: 1,
                          scaleY: 1,
                          opacity: 1,
                        }
                      : {
                          x: originDelta.dx,
                          y: originDelta.dy,
                          scaleX: originDelta.sx,
                          scaleY: originDelta.sy,
                          opacity: 0,
                        }
                  }
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.45,
                    ease: EASE_CURVE,
                  }}
                  onAnimationComplete={handleWindowExited}
                  style={{ width: "min(1100px, 94vw)", height: "82vh" }}
                  className={`relative flex flex-col overflow-hidden rounded-2xl border bg-[#060b18] shadow-2xl ${activeConfig.borderClass}`}
                >
                  {/* Title Bar */}
                  <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-6 py-4">
                    <div className="flex items-center gap-3">
                      <activeConfig.icon className="h-5 w-5 text-white" />
                      <h3 className="font-display text-lg font-bold text-white sm:text-2xl">
                        {activeConfig.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={handleCloseLaptop}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-white/[0.14]"
                    >
                      <X className="h-4 w-4" />
                      <span>Close laptop</span>
                    </button>
                  </div>

                  {/* Scrollable Window Body */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: phase === "open" ? 1 : 0 }}
                    transition={{
                      duration: reducedMotion ? 0.01 : 0.25,
                      delay: phase === "open" && !reducedMotion ? 0.15 : 0,
                    }}
                    className="flex-1 overflow-y-auto p-6 sm:p-8"
                  >
                    {/* SCREEN 1: Technical Skills (Centered Vertically, Original Brand Colors, No Levels) */}
                    {activeConfig.id === "skills" && (
                      <div className="flex min-h-full flex-col items-center justify-center gap-9 py-4">
                        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                          {[
                            { name: "Python", icon: <PythonBrandIcon /> },
                            { name: "HTML", icon: <HtmlBrandIcon /> },
                            { name: "CSS", icon: <CssBrandIcon /> },
                            { name: "JavaScript", icon: <JsBrandIcon /> },
                            {
                              name: "Gen AI",
                              icon: (
                                <Sparkles className="h-9 w-9 text-violet-400" />
                              ),
                            },
                          ].map((skill, idx) => (
                            <motion.div
                              key={skill.name}
                              animate={
                                reducedMotion
                                  ? undefined
                                  : { y: [0, -7, 0] }
                              }
                              transition={{
                                duration: 3.6,
                                repeat: Infinity,
                                delay: idx * 0.22,
                                ease: "easeInOut",
                              }}
                              className="flex flex-col items-center justify-center rounded-2xl border border-cyan-400/25 bg-[#040711]/90 px-4 py-6 text-center shadow-[0_0_24px_rgba(34,211,238,0.1)]"
                            >
                              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                                {skill.icon}
                              </div>
                              <span className="mt-3.5 font-display text-base font-bold text-white">
                                {skill.name}
                              </span>
                            </motion.div>
                          ))}

                          {/* Dashed Pulsing "+" Circle Labelled "Next skill" */}
                          <motion.div
                            animate={
                              reducedMotion
                                ? undefined
                                : { y: [0, -7, 0] }
                            }
                            transition={{
                              duration: 3.6,
                              repeat: Infinity,
                              delay: 1.1,
                              ease: "easeInOut",
                            }}
                            className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-400/35 bg-[#040711]/60 px-4 py-6 text-center"
                          >
                            <div
                              className={`flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-cyan-400/60 bg-cyan-500/10 ${
                                reducedMotion ? "" : "animate-pulse"
                              }`}
                            >
                              <Plus className="h-7 w-7 text-cyan-300" />
                            </div>
                            <span className="mt-3.5 font-display text-base font-bold text-cyan-200">
                              Next skill
                            </span>
                          </motion.div>
                        </div>

                        {/* Status + Blinking Dots */}
                        <div className="text-center">
                          <p className="font-mono text-base text-slate-200 sm:text-lg">
                            Still compiling. Stay tuned
                            <span className="ml-1 inline-flex gap-1">
                              {[0, 1, 2].map((d) => (
                                <motion.span
                                  key={d}
                                  animate={
                                    reducedMotion
                                      ? undefined
                                      : { opacity: [0.2, 1, 0.2] }
                                  }
                                  transition={{
                                    duration: 1.2,
                                    repeat: Infinity,
                                    delay: d * 0.25,
                                  }}
                                  className="text-cyan-300"
                                >
                                  .
                                </motion.span>
                              ))}
                            </span>
                          </p>
                        </div>

                        {/* 60% Width Flowing Line + Bright Dot */}
                        <div className="w-full max-w-[60%] min-w-[260px]">
                          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/60 via-violet-500/60 to-blue-500/60" />
                            {!reducedMotion && (
                              <motion.div
                                animate={{ x: ["-10%", "110%"] }}
                                transition={{
                                  duration: 3.2,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                                className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
                              />
                            )}
                          </div>

                          {/* Learn -> Practice -> Build -> Repeat */}
                          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-xs sm:gap-3 sm:text-sm">
                            {FLOW_STEPS.map((word, idx) => {
                              const isLit = !reducedMotion && flowStep === idx;
                              return (
                                <span
                                  key={word}
                                  className="inline-flex items-center gap-2 sm:gap-3"
                                >
                                  <span
                                    className={`transition-colors duration-300 ${
                                      isLit
                                        ? "font-semibold text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                                        : "text-slate-400"
                                    }`}
                                  >
                                    {word}
                                  </span>
                                  {idx < FLOW_STEPS.length - 1 && (
                                    <span className="text-slate-600">→</span>
                                  )}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SCREEN 2: Featured Projects */}
                    {activeConfig.id === "projects" &&
                      LAPTOP_PROJECTS.length > 0 && (
                        <div className="flex flex-col gap-4">
                          {LAPTOP_PROJECTS.map((proj) => {
                            const isExpanded = expandedProjectId === proj.id;
                            return (
                              <div
                                key={proj.id}
                                className="overflow-hidden rounded-2xl border border-purple-400/30 bg-[#080d1e] transition-colors hover:border-purple-400/55"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedProjectId((prev) =>
                                      prev === proj.id ? null : proj.id
                                    )
                                  }
                                  aria-expanded={isExpanded}
                                  className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-4 p-5 text-left sm:p-6"
                                >
                                  <div>
                                    <span className="font-mono text-xs tracking-widest text-purple-300 uppercase">
                                      {proj.label}
                                    </span>
                                    <h4 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                                      {proj.title}
                                    </h4>
                                    <p className="mt-1 text-sm text-slate-300 sm:text-base">
                                      {proj.shortLine}
                                    </p>
                                  </div>

                                  <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/10 px-4 py-1.5 font-mono text-xs font-medium text-purple-200">
                                    <span>
                                      {isExpanded
                                        ? "Hide details"
                                        : "View details"}
                                    </span>
                                    <ChevronDown
                                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                        isExpanded ? "rotate-180" : ""
                                      }`}
                                    />
                                  </span>
                                </button>

                                <AnimatePresence initial={false}>
                                  {isExpanded && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{
                                        duration: reducedMotion ? 0.01 : 0.28,
                                      }}
                                      className="overflow-hidden border-t border-white/10"
                                    >
                                      <div className="space-y-5 p-5 sm:p-6">
                                        <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                                          {proj.description}
                                        </p>

                                        {proj.contributions &&
                                          proj.contributions.length > 0 && (
                                            <div>
                                              <h5 className="font-mono text-xs tracking-wider text-slate-300 uppercase">
                                                My personal contribution
                                              </h5>
                                              <ul className="mt-2.5 space-y-2">
                                                {proj.contributions.map((c) => (
                                                  <li
                                                    key={c}
                                                    className="flex items-start gap-2.5 text-sm text-slate-200"
                                                  >
                                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                                                    <span>{c}</span>
                                                  </li>
                                                ))}
                                              </ul>
                                            </div>
                                          )}

                                        {proj.teamNote && (
                                          <div className="flex items-start gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 text-sm text-slate-300">
                                            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                                            <p>{proj.teamNote}</p>
                                          </div>
                                        )}

                                        {proj.tags && proj.tags.length > 0 && (
                                          <div className="flex flex-wrap gap-2">
                                            {proj.tags.map((tag) => (
                                              <span
                                                key={tag}
                                                className="rounded-lg border border-purple-400/25 bg-purple-500/10 px-2.5 py-1 font-mono text-xs text-purple-100"
                                              >
                                                {tag}
                                              </span>
                                            ))}
                                          </div>
                                        )}

                                        {proj.status && (
                                          <p className="font-mono text-xs text-emerald-300">
                                            Status: {proj.status}
                                          </p>
                                        )}

                                        <div>
                                          <button
                                            type="button"
                                            className="inline-flex items-center gap-2 rounded-xl border border-blue-400/40 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-blue-100 transition-colors hover:bg-blue-500/25"
                                          >
                                            <LinkedinIcon className="h-3.5 w-3.5" />
                                            <span>LinkedIn</span>
                                            <ExternalLink className="h-3 w-3 opacity-75" />
                                          </button>
                                        </div>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      )}

                    {/* SCREEN 3: Workshops, Hackathons & Credentials */}
                    {activeConfig.id === "workshops" && (
                      <div className="flex flex-col gap-4">
                        {EXPERIENCES.map((exp) => {
                          const isExpanded = expandedActivityId === exp.id;
                          return (
                            <div
                              key={exp.id}
                              className="overflow-hidden rounded-2xl border border-amber-400/30 bg-[#090e1c] transition-colors hover:border-amber-400/55"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedActivityId((prev) =>
                                    prev === exp.id ? null : exp.id
                                  )
                                }
                                aria-expanded={isExpanded}
                                className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-4 p-5 text-left sm:p-6"
                              >
                                <div>
                                  <span className="font-mono text-xs tracking-widest text-amber-300 uppercase">
                                    {exp.type}
                                  </span>
                                  <h4 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                                    {exp.title}
                                  </h4>
                                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                                    <span className="inline-flex items-center gap-1.5">
                                      <Building2 className="h-3.5 w-3.5 text-cyan-400" />
                                      {exp.organizer}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                      <Calendar className="h-3.5 w-3.5 text-amber-300" />
                                      {exp.date}
                                    </span>
                                  </div>
                                </div>

                                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-4 py-1.5 font-mono text-xs font-medium text-amber-200">
                                  <span>
                                    {isExpanded
                                      ? "Hide details"
                                      : "View details"}
                                  </span>
                                  <ChevronDown
                                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                      isExpanded ? "rotate-180" : ""
                                    }`}
                                  />
                                </span>
                              </button>

                              <AnimatePresence initial={false}>
                                {isExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{
                                      duration: reducedMotion ? 0.01 : 0.28,
                                    }}
                                    className="overflow-hidden border-t border-white/10"
                                  >
                                    <div className="space-y-4 p-5 sm:p-6">
                                      <ul className="space-y-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                                        {exp.highlights.map((h) => (
                                          <li
                                            key={h}
                                            className="flex items-start gap-2.5"
                                          >
                                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                                            <span>{h}</span>
                                          </li>
                                        ))}
                                      </ul>

                                      {exp.toolsExposed &&
                                        exp.toolsExposed.length > 0 && (
                                          <div className="flex flex-wrap gap-2 pt-1">
                                            {exp.toolsExposed.map((tool) => (
                                              <span
                                                key={tool}
                                                className="rounded-md border border-amber-400/25 bg-amber-500/10 px-2.5 py-1 font-mono text-xs text-amber-100"
                                              >
                                                {tool}
                                              </span>
                                            ))}
                                          </div>
                                        )}

                                      <div>
                                        <button
                                          type="button"
                                          className="inline-flex items-center gap-2 rounded-xl border border-blue-400/40 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-blue-100 transition-colors hover:bg-blue-500/25"
                                        >
                                          <LinkedinIcon className="h-3.5 w-3.5" />
                                          <span>LinkedIn</span>
                                          <ExternalLink className="h-3 w-3 opacity-75" />
                                        </button>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
