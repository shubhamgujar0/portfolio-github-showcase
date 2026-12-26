"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUp, Copy, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./BrandIcons";
import { PERSONAL_INFO, VISION } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const CONTACT_CHARS = "CONTACT".split("");

const STARS = [
  { x: 6, y: 12, size: 2, delay: "0s" },
  { x: 14, y: 26, size: 1.5, delay: "0.8s" },
  { x: 23, y: 9, size: 2.5, delay: "1.4s" },
  { x: 34, y: 20, size: 1.5, delay: "0.4s" },
  { x: 45, y: 11, size: 2, delay: "1.9s" },
  { x: 56, y: 24, size: 1.5, delay: "1.1s" },
  { x: 67, y: 14, size: 2.2, delay: "0.6s" },
  { x: 76, y: 28, size: 1.5, delay: "1.6s" },
  { x: 84, y: 10, size: 2, delay: "0.2s" },
  { x: 93, y: 22, size: 2.2, delay: "1.3s" },
  { x: 19, y: 42, size: 1.5, delay: "2.1s" },
  { x: 41, y: 38, size: 2, delay: "0.9s" },
  { x: 62, y: 40, size: 1.5, delay: "1.7s" },
  { x: 88, y: 39, size: 2, delay: "0.5s" },
];

export function PersonalityVisionContactSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const roadPathRef = useRef<SVGPathElement>(null);
  const roadDotRef = useRef<SVGCircleElement>(null);
  const orbitPathRef = useRef<SVGPathElement>(null);
  const orbitDotRef = useRef<SVGCircleElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const id = requestAnimationFrame(() => setReducedMotion(isReduced));

    if (isReduced || !rootRef.current) {
      return () => cancelAnimationFrame(id);
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const path = roadPathRef.current;
      const dot = roadDotRef.current;

      if (path && dot) {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        const startPt = path.getPointAtLength(0);
        gsap.set(dot, { attr: { cx: startPt.x, cy: startPt.y } });

        const progressState = { p: 0 };
        gsap.to(progressState, {
          p: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".vision-scene-box",
            start: "top 78%",
            end: "top 25%",
            scrub: 0.45,
          },
          onUpdate: () => {
            const p = progressState.p;
            gsap.set(path, { strokeDashoffset: length * (1 - p) });
            const pt = path.getPointAtLength(length * p);
            gsap.set(dot, { attr: { cx: pt.x, cy: pt.y } });
          },
        });
      }

      // Milestone cards appear as the dot reaches them
      const milestones = gsap.utils.toArray<HTMLElement>(
        ".vision-milestone-card"
      );
      milestones.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 20, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            delay: idx * 0.14,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".vision-scene-box",
              start: "top 74%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      // Mobile vertical road fill
      gsap.fromTo(
        ".vision-mobile-road-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".vision-mobile-track",
            start: "top 80%",
            end: "bottom 55%",
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        ".contact-char",
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.055,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 82%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        ".contact-photo-wrap",
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      const orbitPath = orbitPathRef.current;
      const orbitDot = orbitDotRef.current;
      if (orbitPath && orbitDot) {
        const orbitLen = orbitPath.getTotalLength();
        gsap.set(orbitPath, {
          strokeDasharray: orbitLen,
          strokeDashoffset: orbitLen,
        });

        gsap.to(orbitPath, {
          strokeDashoffset: 0,
          duration: 1.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 78%",
            toggleActions: "play reverse play reverse",
          },
        });

        const orbitLoop = { t: 0 };
        gsap.to(orbitLoop, {
          t: 1,
          duration: 9,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            const pt = orbitPath.getPointAtLength(orbitLen * orbitLoop.t);
            gsap.set(orbitDot, { attr: { cx: pt.x, cy: pt.y } });
          },
        });
      }

      gsap.fromTo(
        ".contact-bubble",
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.1,
          ease: "back.out(1.6)",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 76%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        ".site-footer",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".site-footer",
            start: "top 95%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    }, rootRef);

    return () => {
      cancelAnimationFrame(id);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative z-20">
      {/* MY VISION SECTION (One Screen, SVG + CSS Starry Night, Mountains & Gradient Road) */}
      <section
        id="vision"
        className="relative flex min-h-[88vh] flex-col justify-center px-5 py-16 sm:px-10 sm:py-20 lg:px-14"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <SectionHeader
            eyebrow={`04 // ${VISION.label}`}
            title={VISION.heading}
            subtitle={VISION.line}
            align="center"
          />

          {/* SVG + CSS Scenic Road Container */}
          <div className="vision-scene-box relative mx-auto mt-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#040712] via-[#070d20] to-[#0a1024] p-6 shadow-2xl sm:p-10">
            {/* Twinkling Starry Night */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {STARS.map((star, idx) => (
                <span
                  key={idx}
                  style={{
                    left: `${star.x}%`,
                    top: `${star.y}%`,
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    animationDelay: star.delay,
                  }}
                  className={`absolute rounded-full bg-white/80 ${
                    reducedMotion ? "" : "animate-pulse"
                  }`}
                />
              ))}
            </div>

            {/* Layered SVG Mountains & Winding Gradient Road (Desktop) */}
            <div className="relative hidden lg:block">
              <svg
                viewBox="0 0 1200 320"
                className="h-[270px] w-full overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="visionRoadGrad"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                  <linearGradient
                    id="mountainBack"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#1e293b" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#050814" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient
                    id="mountainFront"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#0f172a" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#040711" stopOpacity="0.98" />
                  </linearGradient>
                </defs>

                {/* Back Mountain Silhouettes */}
                <path
                  d="M0 320 L180 185 L340 245 L560 140 L760 220 L980 105 L1200 210 L1200 320 Z"
                  fill="url(#mountainBack)"
                />
                {/* Front Mountain Silhouettes */}
                <path
                  d="M0 320 L120 240 L290 280 L470 190 L670 255 L890 155 L1080 230 L1200 180 L1200 320 Z"
                  fill="url(#mountainFront)"
                />

                {/* Faint Base Road Guide */}
                <path
                  d="M 100 280 C 160 278, 180 268, 200 266 C 340 250, 460 202, 600 192 C 740 182, 860 128, 1000 104 C 1055 94, 1095 82, 1135 72"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Animated Gradient Road */}
                <path
                  ref={roadPathRef}
                  d="M 100 280 C 160 278, 180 268, 200 266 C 340 250, 460 202, 600 192 C 740 182, 860 128, 1000 104 C 1055 94, 1095 82, 1135 72"
                  stroke="url(#visionRoadGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />

                {/* 3 Glowing Milestone Nodes directly above the 3 cards (x = 200, 600, 1000) */}
                <circle
                  cx="200"
                  cy="266"
                  r="8"
                  fill="#3b82f6"
                  className="drop-shadow-[0_0_12px_#3b82f6]"
                />
                <circle
                  cx="600"
                  cy="192"
                  r="8"
                  fill="#8b5cf6"
                  className="drop-shadow-[0_0_12px_#8b5cf6]"
                />
                <circle
                  cx="1000"
                  cy="104"
                  r="8"
                  fill="#f59e0b"
                  className="drop-shadow-[0_0_12px_#f59e0b]"
                />

                {/* Pulsing North Star at the end */}
                <g
                  transform="translate(1135, 72)"
                  className={reducedMotion ? "" : "animate-pulse"}
                >
                  <circle r="15" fill="#f59e0b" opacity="0.25" />
                  <path
                    d="M0 -14 L3.5 -3.5 L14 0 L3.5 3.5 L0 14 L-3.5 3.5 L-14 0 L-3.5 -3.5 Z"
                    fill="#fde68a"
                  />
                </g>

                {/* Traveling Glowing Dot */}
                <circle
                  ref={roadDotRef}
                  cx="1135"
                  cy="72"
                  r="6.5"
                  fill="#ffffff"
                  className="drop-shadow-[0_0_14px_#38bdf8]"
                />
              </svg>

              {/* 3 Desktop Milestone Cards Positioned Cleanly Below */}
              <div className="mt-2 grid grid-cols-3 gap-5">
                {VISION.milestones.map((m, idx) => {
                  const accentBorder =
                    idx === 0
                      ? "border-blue-400/35"
                      : idx === 1
                      ? "border-violet-400/35"
                      : "border-amber-400/35";
                  const accentText =
                    idx === 0
                      ? "text-blue-300"
                      : idx === 1
                      ? "text-violet-300"
                      : "text-amber-300";

                  return (
                    <div
                      key={m.id}
                      className={`vision-milestone-card glass-panel rounded-2xl border p-5 ${accentBorder}`}
                    >
                      <p
                        className={`font-mono text-xs font-bold tracking-wider uppercase ${accentText}`}
                      >
                        {m.title}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                        {m.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile Vertical Road + Stacked Milestone Cards */}
            <div className="vision-mobile-track relative pl-8 lg:hidden">
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-2.5 w-[3px] rounded-full bg-white/10"
              >
                <div className="vision-mobile-road-fill h-full w-full origin-top rounded-full bg-gradient-to-b from-blue-500 via-violet-500 to-amber-400" />
              </div>

              <div className="space-y-5">
                {VISION.milestones.map((m, idx) => {
                  const dotColor =
                    idx === 0
                      ? "bg-blue-400 shadow-[0_0_10px_#3b82f6]"
                      : idx === 1
                      ? "bg-violet-400 shadow-[0_0_10px_#8b5cf6]"
                      : "bg-amber-400 shadow-[0_0_10px_#f59e0b]";
                  const titleColor =
                    idx === 0
                      ? "text-blue-300"
                      : idx === 1
                      ? "text-violet-300"
                      : "text-amber-300";

                  return (
                    <div
                      key={m.id}
                      className="vision-milestone-card relative glass-panel rounded-2xl border border-white/12 p-5"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-6 -left-[27px] h-3.5 w-3.5 rounded-full ${dotColor}`}
                      />
                      <p
                        className={`font-mono text-xs font-bold tracking-wider uppercase ${titleColor}`}
                      >
                        {m.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                        {m.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* OPEN TO Row */}
            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-6">
              <span className="font-mono text-xs font-semibold tracking-[0.22em] text-slate-400 uppercase">
                OPEN TO
              </span>
              {VISION.openTo.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-200 sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section & Footer */}
      <section
        id="contact"
        className="relative overflow-hidden px-5 pt-24 pb-12 sm:px-10 lg:px-14"
      >
        {/* Soft Twinkling Stars */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {STARS.slice(0, 10).map((star, idx) => (
            <span
              key={`c-star-${idx}`}
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
              }}
              className={`absolute rounded-full bg-white/70 ${
                reducedMotion ? "" : "animate-pulse"
              }`}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-[1440px]">
          {/* Huge "CONTACT" behind the photo */}
          <div className="relative z-0 mx-auto w-full max-w-[1280px] pt-2 select-none">
            <div
              aria-hidden="true"
              className="flex w-full items-center justify-between font-anton text-[16.5vw] leading-[0.95] tracking-[-0.02em] uppercase lg:text-[min(14vw,240px)]"
            >
              {CONTACT_CHARS.map((ch, idx) => (
                <span
                  key={idx}
                  className="contact-char inline-block bg-gradient-to-b from-[#4295EA] to-[#0C1A3D] bg-clip-text text-transparent"
                >
                  {ch}
                </span>
              ))}
            </div>
          </div>

          {/* Photo + Tilted Orbit Ring + 4 Social Bubbles */}
          <div className="relative z-10 mx-auto -mt-12 flex max-w-5xl flex-col items-center sm:-mt-20 lg:-mt-32">
            {/* Desktop Tilted Orbit Ring & 4 Corner Bubbles (never overlap face) */}
            <div className="relative flex w-full items-end justify-center">
              {/* Tilted SVG Orbit Ring */}
              <svg
                viewBox="0 0 900 380"
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden w-[92%] max-w-[820px] -translate-x-1/2 -translate-y-1/2 lg:block"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id="contactOrbitGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#818cf8" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.85" />
                  </linearGradient>
                </defs>
                <g transform="rotate(-11 450 190)">
                  <path
                    ref={orbitPathRef}
                    d="M 80 190 A 370 115 0 1 1 820 190 A 370 115 0 1 1 80 190"
                    stroke="url(#contactOrbitGrad)"
                    strokeWidth="2"
                  />
                  <circle
                    ref={orbitDotRef}
                    cx="80"
                    cy="190"
                    r="5.5"
                    fill="#ffffff"
                    className="drop-shadow-[0_0_12px_#38bdf8]"
                  />
                </g>
              </svg>

              {/* Center Photo with Slow Blue Glow & Soft Bottom Fade (No box/border) */}
              <div className="contact-photo-wrap relative z-10 flex w-full max-w-[300px] items-end justify-center sm:max-w-[340px] lg:max-w-[380px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-[10%] h-[65%] w-full rounded-full bg-[#4295EA]/[0.16] blur-[110px]"
                />
                <motion.div
                  animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 flex w-full justify-center"
                >
                  <Image
                    src="/images/my-photo.svg"
                    alt={PERSONAL_INFO.fullName}
                    width={1086}
                    height={1448}
                    unoptimized
                    className="h-auto max-h-[340px] w-auto object-contain object-bottom sm:max-h-[400px] lg:max-h-[440px]"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom, black 82%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, black 82%, transparent 100%)",
                    }}
                  />
                </motion.div>
              </div>

              {/* Desktop Orbit Bubbles (~1.5x larger, positioned well clear of center face) */}
              {/* 1. Email Bubble (Top-Left) */}
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="contact-bubble absolute top-[14%] -left-4 z-20 hidden lg:block xl:-left-8"
              >
                <div className="group flex items-center gap-3 rounded-full border border-cyan-400/45 bg-[#070d1e]/92 p-2 pr-4 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyan-300 hover:shadow-[0_0_32px_rgba(34,211,238,0.38)]">
                  <button
                    type="button"
                    className="inline-flex items-center gap-3 rounded-full bg-cyan-500/15 px-5 py-3 text-base font-semibold text-white"
                  >
                    <Mail className="h-5 w-5 text-cyan-300" />
                    <span>Email</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-white"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </button>
                </div>
              </motion.div>

              {/* 2. LinkedIn Bubble (Bottom-Left) */}
              <motion.button
                type="button"
                animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="contact-bubble absolute bottom-[18%] left-0 z-20 hidden items-center gap-3 rounded-full border border-blue-400/45 bg-[#070d1e]/92 px-8 py-4.5 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-blue-300 hover:shadow-[0_0_32px_rgba(59,130,246,0.4)] lg:inline-flex xl:left-4"
              >
                <LinkedinIcon className="h-5 w-5 text-blue-400" />
                <span>LinkedIn</span>
              </motion.button>

              {/* 3. GitHub Bubble (Top-Right) */}
              <motion.button
                type="button"
                animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="contact-bubble absolute top-[14%] right-0 z-20 hidden items-center gap-3 rounded-full border border-violet-400/45 bg-[#070d1e]/92 px-8 py-4.5 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-violet-300 hover:shadow-[0_0_32px_rgba(139,92,246,0.4)] lg:inline-flex xl:right-4"
              >
                <GithubIcon className="h-5 w-5 text-violet-400" />
                <span>GitHub</span>
              </motion.button>

              {/* 4. Instagram Bubble (Bottom-Right) */}
              <motion.button
                type="button"
                animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="contact-bubble absolute -right-4 bottom-[18%] z-20 hidden items-center gap-3 rounded-full border border-pink-400/45 bg-[#070d1e]/92 px-8 py-4.5 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-pink-300 hover:shadow-[0_0_32px_rgba(244,114,182,0.38)] lg:inline-flex xl:-right-8"
              >
                <InstagramIcon className="h-5 w-5 text-pink-400" />
                <span>Instagram</span>
              </motion.button>
            </div>

            {/* Mobile & Tablet 2x2 Grid of 4 Large Bubbles Below Photo */}
            <div className="mt-6 grid w-full max-w-md grid-cols-2 gap-3 lg:hidden">
              <div className="contact-bubble flex min-h-[52px] items-center justify-between gap-1.5 rounded-2xl border border-cyan-400/35 bg-[#070d1e]/90 px-3 py-2.5 active:scale-95">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
                  <span>Email</span>
                </button>
                <button
                  type="button"
                  aria-label="Copy email address"
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-slate-200 active:scale-95"
                >
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </button>
              </div>

              <button
                type="button"
                className="contact-bubble inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-blue-400/35 bg-[#070d1e]/90 px-4 py-3 text-[15px] font-medium text-white active:scale-95"
              >
                <LinkedinIcon className="h-4 w-4 text-blue-400" />
                <span>LinkedIn</span>
              </button>
              <button
                type="button"
                className="contact-bubble inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-violet-400/35 bg-[#070d1e]/90 px-4 py-3 text-[15px] font-medium text-white active:scale-95"
              >
                <GithubIcon className="h-4 w-4 text-violet-400" />
                <span>GitHub</span>
              </button>
              <button
                type="button"
                className="contact-bubble inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-pink-400/35 bg-[#070d1e]/90 px-4 py-3 text-[15px] font-medium text-white active:scale-95"
              >
                <InstagramIcon className="h-4 w-4 text-pink-400" />
                <span>Instagram</span>
              </button>
            </div>

            {/* Closing Copy */}
            <div className="mt-8 text-center">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Let&apos;s build something together.
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                Open to internships, hackathons and collaborations
              </p>
            </div>
          </div>

          {/* Footer */}
          <footer className="site-footer mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 sm:flex-row">
            <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
              <p>Your Name · Your City</p>
              <p className="text-xs text-slate-500">
                Created by{" "}
                <a
                  href="https://github.com/shubhamgujar0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition-colors hover:text-cyan-300"
                >
                  shubhamgujar0
                </a>
              </p>
            </div>
            <a
              href="#hero"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 text-cyan-300" />
            </a>
          </footer>
        </div>
      </section>
    </div>
  );
}
