"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const ABOUT_PARAGRAPHS = [
  "Hi, I am Your Name, a Your Year student pursuing Your Degree at Your College. Originally from Your Hometown, I am currently based in Your City.",
  "This is a short placeholder introduction about your curiosity for technology, programming fundamentals, and building practical web and software projects.",
  "Use this space to share your learning mindset, teamwork experience, and long-term goals as an aspiring developer.",
];

const EDUCATION_FACTS = [
  { label: "Current year", value: "Your Year" },
  { label: "Expected graduation", value: "20XX" },
  { label: "Based in", value: "Your City" },
  { label: "Hometown", value: "Your Hometown" },
];

export function AboutEducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const id = requestAnimationFrame(() => setReducedMotion(isReduced));
    if (isReduced || !sectionRef.current) {
      return () => cancelAnimationFrame(id);
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-right-card",
        { opacity: 0, x: 36 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-main-grid",
            start: "top 84%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        ".about-para-line",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-narrative-box",
            start: "top 82%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    }, sectionRef);

    return () => {
      cancelAnimationFrame(id);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-20 px-5 py-28 sm:px-10 sm:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="about-main-grid flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-8">
          {/* Mobile-only photo above text */}
          <div className="relative mx-auto flex w-full max-w-[280px] items-end justify-center lg:hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-6 h-44 rounded-full bg-[#4295EA]/[0.14] blur-[90px]"
            />
            <Image
              src="/images/my-photo.svg"
              alt={PERSONAL_INFO.fullName}
              width={420}
              height={560}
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

          {/* Left 38% on desktop: anchored About photo with gentle 6s idle float & sway */}
          <div className="hidden lg:flex lg:w-[38%] lg:items-end lg:justify-center lg:pt-8">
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
              className="relative flex w-full max-w-[440px] items-end justify-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-[10%] h-[60%] w-full rounded-full bg-[#4295EA]/[0.14] blur-[110px]"
              />
              <Image
                src="/images/my-photo.svg"
                alt={PERSONAL_INFO.fullName}
                width={1086}
                height={1448}
                unoptimized
                className="relative z-10 h-auto max-h-[580px] w-auto object-contain object-bottom"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 85%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 85%, transparent 100%)",
                }}
              />
            </motion.div>
          </div>

          {/* Right 62%: About Me heading, tagline, 3 short paragraphs, and Education card */}
          <div className="flex w-full flex-col gap-7 lg:w-[62%]">
            {/* About Me Heading */}
            <div className="about-right-card pt-2">
              <h2 className="bg-gradient-to-r from-white to-[#4AC8FF] bg-clip-text pt-1.5 font-unbounded text-3xl leading-[1.3] font-bold tracking-tight text-transparent uppercase sm:text-4xl lg:text-[2.75rem]">
                About Me
              </h2>

              {/* Tagline in Cormorant Garamond italic 600, #8FDCFF, in quotes */}
              <p className="mt-3 font-cormorant text-2xl font-semibold text-[#8FDCFF] italic sm:text-[1.75rem]">
                &ldquo;{PERSONAL_INFO.tagline}&rdquo;
              </p>
            </div>

            {/* 3 Short Paragraphs in Manrope */}
            <div className="about-right-card about-narrative-box space-y-4 font-manrope text-base leading-[1.8] text-slate-200 sm:text-[1.06rem]">
              {ABOUT_PARAGRAPHS.map((p, idx) => (
                <p key={idx} className="about-para-line">
                  {p}
                </p>
              ))}
            </div>

            {/* One Education Card */}
            <div className="about-right-card glass-panel glass-panel-hover rounded-2xl p-7 font-manrope sm:p-9">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-[#4AC8FF]">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs tracking-widest text-[#4AC8FF] uppercase">
                    Education
                  </span>
                  <h3 className="mt-1 font-syne text-xl font-bold text-white sm:text-2xl">
                    Your Degree
                  </h3>
                  <p className="mt-2 text-base font-medium text-slate-200">
                    Your College
                  </p>
                  <p className="mt-0.5 text-base text-[#8FDCFF]">
                    Your Academy
                  </p>
                </div>
              </div>

              {/* 2x2 Quick Facts Grid */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 border-t border-white/10 pt-6 sm:grid-cols-2">
                {EDUCATION_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-white/8 bg-white/[0.025] px-4 py-3.5"
                  >
                    <span className="block text-xs tracking-wide text-slate-400">
                      {fact.label}
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-white sm:text-base">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
