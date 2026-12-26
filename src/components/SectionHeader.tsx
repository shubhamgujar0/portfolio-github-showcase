"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !headerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 86%",
          end: "bottom 14%",
          toggleActions: "play reverse play reverse",
        },
      });

      tl.fromTo(
        ".sh-eyebrow",
        { opacity: 0, x: -16 },
        { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" },
        0
      )
        .fromTo(
          ".sh-outline-char",
          { opacity: 0, y: 24, rotateX: -75 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.4,
            stagger: 0.018,
            ease: "power3.out",
          },
          0.05
        )
        .fromTo(
          ".sh-fill-char",
          { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
          {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            clearProps: "clipPath",
            duration: 0.4,
            stagger: 0.018,
            ease: "power2.out",
          },
          0.18
        )
        .fromTo(
          ".sh-sub-word",
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.28,
            stagger: 0.02,
            ease: "power2.out",
          },
          0.35
        );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  const titleWords = title.split(" ");
  const subtitleWords = subtitle ? subtitle.split(" ") : [];

  return (
    <div
      ref={headerRef}
      className={`mb-14 sm:mb-16 ${
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"
      }`}
    >
      <div
        className={`sh-eyebrow mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-cyan-300 uppercase ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-[1px] w-7 bg-gradient-to-r from-cyan-400 to-blue-500" />
        <span>{eyebrow}</span>
      </div>

      <h2
        aria-label={title}
        style={{ perspective: 700 }}
        className={`flex flex-wrap gap-x-3 gap-y-1 pt-2 font-display text-3xl leading-[1.28] font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.25] ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        {titleWords.map((word, wIdx) => (
          <span key={wIdx} className="inline-flex whitespace-nowrap">
            {word.split("").map((char, cIdx) => (
              <span key={cIdx} className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="sh-outline-char block text-transparent"
                  style={{
                    WebkitTextStroke: "1px rgba(56, 189, 248, 0.7)",
                  }}
                >
                  {char}
                </span>
                <span
                  aria-hidden="true"
                  className="sh-fill-char absolute inset-0 block text-white"
                >
                  {char}
                </span>
              </span>
            ))}
          </span>
        ))}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 flex flex-wrap gap-x-1.5 text-base leading-[1.75] text-slate-300/90 sm:text-[1.06rem] ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          {subtitleWords.map((w, i) => (
            <span key={i} className="sh-sub-word inline-block">
              {w}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
