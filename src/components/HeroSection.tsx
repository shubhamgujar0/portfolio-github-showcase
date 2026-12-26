"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  ChevronDown,
  FastForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { syne } from "@/app/fonts";
import {
  playLetterWhooshTick,
  playNameSwipe,
  playPhotoWhooshImpact,
} from "@/lib/sound";
import { CppCodeWindow } from "./CppCodeWindow";

const PORTFOLIO_CHARS = "PORTFOLIO".split("");
const FIRST_NAME_CHARS = "YOUR".split("");
const LAST_NAME_CHARS = "NAME".split("");

const ROLES = [
  "Aspiring Software Engineer",
  "AI Enthusiast",
  "Future Entrepreneur",
  "AI & Data Science Student",
  "Problem Solver",
  "Building Ideas with Code",
  "Learning Today, Leading Tomorrow",
  "Turning Curiosity into Creation",
];

interface HeroSectionProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onIntroComplete: () => void;
  introComplete: boolean;
}

export function HeroSection({
  soundEnabled,
  onToggleSound,
  onIntroComplete,
  introComplete,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const soundRef = useRef(soundEnabled);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  const [showSkip, setShowSkip] = useState(false);
  const [startTyping, setStartTyping] = useState(false);
  const [typedRole, setTypedRole] = useState(ROLES[0]);
  const [reducedMotion, setReducedMotion] = useState(false);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem("sg_hero_intro_v5", "1");
    } catch {
      // Ignore storage errors
    }
    setShowSkip(false);
    setStartTyping(true);
    onIntroComplete();
  }, [onIntroComplete]);

  const handleSkip = () => {
    if (timelineRef.current) {
      timelineRef.current.progress(1);
    }
    finishIntro();
  };

  // Opening animation starts directly on page load
  useEffect(() => {
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem("sg_hero_intro_v5") === "1";
    } catch {
      alreadyPlayed = false;
    }

    if (isReduced || alreadyPlayed) {
      const id = requestAnimationFrame(() => {
        setReducedMotion(isReduced);
        finishIntro();
      });
      return () => cancelAnimationFrame(id);
    }

    const skipId = requestAnimationFrame(() => setShowSkip(true));

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          finishIntro();
        },
      });
      timelineRef.current = tl;

      gsap.set(".hero-char-wrap", { perspective: 800 });
      gsap.set(".hero-outline-char", { opacity: 0, y: 36, rotateX: -75 });
      gsap.set(".hero-fill-char", {
        opacity: 0,
        clipPath: "inset(100% 0% 0% 0%)",
      });
      gsap.set(".hero-streak-char", { opacity: 0, yPercent: 100 });
      gsap.set(".hero-name-char", { opacity: 0, y: 24 });
      gsap.set(".hero-quote", { opacity: 0, y: 18 });
      gsap.set(".hero-role-wrap", { opacity: 0, y: 14 });
      gsap.set(".hero-ctas", { opacity: 0, y: 16 });
      gsap.set(".hero-terminal", { opacity: 0, x: 32 });
      gsap.set(".hero-scroll-hint", { opacity: 0 });
      gsap.set(".hero-mobile-photo", { opacity: 0, y: 40, scale: 0.94 });
      gsap.set(".hero-desktop-photo", { opacity: 0, y: 60, scale: 0.92 });

      // 1. "PORTFOLIO" appears letter by letter with soft sound per letter (0.1s -> 1.9s)
      PORTFOLIO_CHARS.forEach((_, idx) => {
        const t = 0.1 + idx * 0.17;
        tl.call(() => playLetterWhooshTick(soundRef.current), undefined, t)
          .to(
            `.hero-outline-char-${idx}`,
            { opacity: 1, y: 0, rotateX: 0, duration: 0.34, ease: "power3.out" },
            t
          )
          .to(
            `.hero-streak-char-${idx}`,
            { opacity: 0.6, yPercent: -100, duration: 0.34, ease: "power2.out" },
            t + 0.04
          )
          .to(
            `.hero-streak-char-${idx}`,
            { opacity: 0, duration: 0.14 },
            t + 0.3
          )
          .to(
            `.hero-fill-char-${idx}`,
            {
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              clearProps: "clipPath",
              duration: 0.36,
              ease: "power2.out",
            },
            t + 0.1
          );
      });

      // 2. Photo rises from the bottom (2.0s)
      tl.call(() => playPhotoWhooshImpact(soundRef.current), undefined, 2.0)
        .to(
          ".hero-desktop-photo",
          { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: "power3.out" },
          2.0
        )
        .to(
          ".hero-mobile-photo",
          { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: "power3.out" },
          2.0
        );

      // 3. Left details: Name, Quote, Role, Buttons (2.5s -> 4.0s)
      tl.call(() => playNameSwipe(soundRef.current), undefined, 2.5)
        .to(
          ".hero-name-char",
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.055,
            ease: "power3.out",
          },
          2.5
        )
        .to(
          ".hero-quote",
          { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" },
          3.25
        )
        .to(
          ".hero-role-wrap",
          { opacity: 1, y: 0, duration: 0.38, ease: "power2.out" },
          3.48
        )
        .to(
          ".hero-ctas",
          { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" },
          3.68
        );

      // 4. Code window slides in & starts typing, navbar fades in (4.1s+)
      tl.call(() => onIntroComplete(), undefined, 4.1)
        .to(
          ".hero-terminal",
          { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" },
          4.15
        )
        .call(() => setStartTyping(true), undefined, 4.35)
        .to(
          ".hero-scroll-hint",
          { opacity: 1, duration: 0.35 },
          4.6
        );
    }, heroRef);

    return () => {
      cancelAnimationFrame(skipId);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // PORTFOLIO ON SCROLL: letters disappear one by one on scroll down, return one by one on scroll up
  useEffect(() => {
    if (!introComplete) return;
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-portfolio-char",
        { opacity: 1, y: 0 },
        {
          opacity: 0,
          y: -28,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "45% top",
            scrub: 0.35,
          },
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [introComplete]);

  // Infinite rotating typing role line: type -> pause 2s -> delete -> next
  useEffect(() => {
    if (!introComplete || reducedMotion) return;

    let roleIdx = 0;
    let charIdx = ROLES[0].length;
    let phase: "pausing" | "deleting" | "typing" = "pausing";
    let timerId: ReturnType<typeof setTimeout>;

    const step = () => {
      const current = ROLES[roleIdx];

      if (phase === "pausing") {
        phase = "deleting";
        timerId = setTimeout(step, 2000);
        return;
      }

      if (phase === "deleting") {
        if (charIdx > 0) {
          charIdx--;
          setTypedRole(current.slice(0, charIdx));
          timerId = setTimeout(step, 32);
        } else {
          roleIdx = (roleIdx + 1) % ROLES.length;
          phase = "typing";
          timerId = setTimeout(step, 180);
        }
        return;
      }

      if (charIdx < current.length) {
        charIdx++;
        setTypedRole(current.slice(0, charIdx));
        timerId = setTimeout(step, 52);
      } else {
        phase = "pausing";
        timerId = setTimeout(step, 50);
      }
    };

    timerId = setTimeout(step, 2000);
    return () => clearTimeout(timerId);
  }, [introComplete, reducedMotion]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-5 pt-20 pb-8 sm:px-10 sm:pt-24 lg:h-[min(100vh,1000px)] lg:min-h-[700px] lg:px-14"
    >
      {/* Opening Controls: Mute & Skip (visible during intro) */}
      {showSkip && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 sm:right-10">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute sound" : "Unmute sound"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#070b16]/85 text-slate-100 backdrop-blur-md transition-colors hover:border-cyan-400/70"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-cyan-300" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
          </button>
          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 bg-[#070b16]/85 px-4 py-2 font-mono text-xs tracking-wider text-slate-100 backdrop-blur-md transition-colors hover:border-cyan-400/70 hover:text-white"
          >
            <span>Skip</span>
            <FastForward className="h-3.5 w-3.5 text-cyan-300" />
          </button>
        </div>
      )}

      {/* Top Full-Width "PORTFOLIO" in Anton, anchored cleanly inside hero */}
      <div className="relative z-[5] mx-auto w-full max-w-[1920px] pt-1 select-none">
        <div
          aria-hidden="true"
          className="hero-char-wrap flex w-full items-center justify-between font-anton text-[15vw] leading-[0.95] tracking-[-0.02em] uppercase lg:text-[min(14vw,240px)] 2xl:text-[min(13.5vw,310px)]"
        >
          {PORTFOLIO_CHARS.map((char, idx) => (
            <span
              key={idx}
              className="hero-portfolio-char relative inline-block pt-1"
            >
              <span
                className={`hero-outline-char hero-outline-char-${idx} block text-transparent`}
                style={{
                  WebkitTextStroke: "1.2px rgba(66, 149, 234, 0.35)",
                }}
              >
                {char}
              </span>
              <span
                className={`hero-fill-char hero-fill-char-${idx} absolute inset-0 block bg-gradient-to-b from-[#4295EA] to-[#0C1A3D] bg-clip-text text-transparent`}
              >
                {char}
              </span>
              <span
                className={`hero-streak-char hero-streak-char-${idx} pointer-events-none absolute inset-0 block bg-gradient-to-b from-transparent via-cyan-200/65 to-transparent bg-clip-text text-transparent`}
              >
                {char}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* 3-Column Desktop Layout: Left (36%) | Center Photo (34%) | Right C++ Code Window (30%) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1920px] flex-1 flex-col justify-center gap-6 py-3 lg:-mt-20 lg:flex-row lg:items-center lg:justify-between lg:gap-4 xl:-mt-24">
        {/* LEFT COLUMN: Larger Syne 800 Name, (Mobile Photo), Cormorant Quote, Role, Buttons */}
        <div className="w-full lg:w-[36%]">
          <h1
            aria-label="Your Name"
            className={`${syne.className} text-[10vw] leading-[1.06] font-extrabold tracking-tight sm:text-6xl lg:text-[3rem] xl:text-[3.75rem] 2xl:text-[4.5rem]`}
          >
            <span className="block whitespace-nowrap">
              {FIRST_NAME_CHARS.map((ch, idx) => (
                <span
                  key={`f-${idx}`}
                  className="hero-name-char inline-block text-white"
                >
                  {ch}
                </span>
              ))}
            </span>
            <span className="mt-1 block whitespace-nowrap">
              {LAST_NAME_CHARS.map((ch, idx) => (
                <span
                  key={`l-${idx}`}
                  className="hero-name-char inline-block text-[#4AC8FF]"
                >
                  {ch}
                </span>
              ))}
            </span>
          </h1>

          {/* MOBILE PHOTO: Centered below PORTFOLIO / Name */}
          <div className="hero-mobile-photo relative mx-auto my-6 flex w-full max-w-[280px] items-end justify-center lg:hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-6 h-44 rounded-full bg-[#4295EA]/[0.14] blur-[90px]"
            />
            <Image
              src="/images/my-photo.svg"
              alt={PERSONAL_INFO.fullName}
              width={420}
              height={560}
              priority
              unoptimized
              className="relative z-10 h-auto max-h-[340px] w-auto object-contain object-bottom"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 82%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 82%, transparent 100%)",
              }}
            />
          </div>

          {/* Quote in Cormorant Garamond Italic */}
          <p className="hero-quote mt-4 font-cormorant text-2xl font-semibold text-slate-100 italic sm:text-3xl lg:mt-6 lg:text-[1.85rem] xl:text-[2.15rem]">
            &ldquo;{PERSONAL_INFO.tagline}&rdquo;
          </p>

          {/* Single-Row Rotating Typing Role Line */}
          <div className="hero-role-wrap mt-3.5 flex h-7 items-center overflow-hidden text-[15px] font-medium tracking-wide whitespace-nowrap text-cyan-300 sm:text-base xl:text-lg">
            <span className="truncate">{typedRole}</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-4 w-[2px] shrink-0 animate-pulse bg-cyan-300"
            />
          </div>

          {/* CTA Buttons (Full-width & >=44px tap target on mobile) */}
          <div className="hero-ctas mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#skills"
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#4295EA] to-cyan-500 px-6 py-3.5 text-[15px] font-medium text-white transition-all duration-300 hover:brightness-110 active:scale-[0.99] sm:w-auto xl:px-7 xl:text-base"
            >
              Explore My Work
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl border border-white/25 bg-white/[0.04] px-6 py-3.5 text-[15px] font-medium text-slate-100 transition-all duration-300 hover:border-white/45 hover:bg-white/[0.08] hover:text-white active:scale-[0.99] sm:w-auto xl:px-7 xl:text-base"
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>

        {/* CENTER COLUMN (~34% on desktop): Anchored to hero container height */}
        <div className="hero-desktop-photo relative hidden h-[min(70vh,680px)] w-[34%] items-end justify-center lg:flex">
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { y: [0, -8, 0], x: [0, 6, 0] }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-full w-full items-end justify-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[14%] h-[62%] w-full rounded-full bg-[#4295EA]/[0.15] blur-[120px]"
            />
            <Image
              src="/images/my-photo.svg"
              alt={PERSONAL_INFO.fullName}
              width={1086}
              height={1448}
              priority
              unoptimized
              className="relative z-10 h-full w-auto max-w-full object-contain object-bottom"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 85%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 85%, transparent 100%)",
              }}
            />
          </motion.div>
        </div>

        {/* RIGHT COLUMN (~30% on desktop, full width below buttons on mobile): C++ Developer Code Window */}
        <div className="hero-terminal mt-4 w-full lg:mt-0 lg:w-[30%]">
          <CppCodeWindow
            startTyping={startTyping}
            soundEnabled={soundEnabled}
            reducedMotion={reducedMotion}
          />
        </div>
      </div>

      {/* Scroll Indicator positioned cleanly on the bottom-left */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1920px] justify-start">
        <a
          href="#about"
          aria-label="Scroll to explore portfolio"
          className="hero-scroll-hint group hidden items-center gap-2 font-mono text-xs tracking-[0.24em] text-slate-300 uppercase transition-colors hover:text-cyan-300 lg:inline-flex"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
