"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import {
  Award,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Hash,
  Maximize2,
  X,
} from "lucide-react";
import { LinkedinIcon } from "./BrandIcons";
import { CERTIFICATES } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function CertificatesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const total = CERTIFICATES.length;

  const goPrev = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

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

  // Keyboard navigation (Left/Right arrows when section is visible, Esc to close fullscreen)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (fullscreenOpen) {
        if (e.key === "Escape") {
          setFullscreenOpen(false);
        }
        return;
      }

      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.8 && rect.bottom > 80;
      if (!inView) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreenOpen, goPrev, goNext]);

  // Lock body scroll when full-screen certificate is open
  useEffect(() => {
    if (!fullscreenOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [fullscreenOpen]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      goPrev();
    }
  };

  if (total === 0) {
    return (
      <section
        id="certificates"
        className="relative z-20 px-5 py-24 sm:px-10 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px]">
          <SectionHeader
            eyebrow="03 // Credentials"
            title="Certificates & Credentials"
          />
          <div className="glass-panel rounded-2xl p-8 text-center">
            <Award className="mx-auto h-8 w-8 text-cyan-300/80" />
            <p className="mt-3 font-display text-lg text-slate-200">
              Certificates coming soon.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const currentCert = CERTIFICATES[activeIndex];

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative z-20 flex min-h-[90vh] flex-col justify-center overflow-hidden px-5 py-16 sm:px-10 sm:py-20 lg:px-14"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-8 sm:mb-10">
          <SectionHeader
            eyebrow="03 // Credentials"
            title="Certificates & Credentials"
            align="center"
          />
        </div>

        {/* 3D Coverflow Stage */}
        <div
          className="relative mx-auto flex h-[270px] w-full max-w-5xl items-center justify-center sm:h-[340px] lg:h-[370px]"
          style={{ perspective: "1300px" }}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous certificate"
            className="absolute left-0 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#070b16]/85 text-slate-200 backdrop-blur-md transition-all hover:border-purple-400/60 hover:text-white active:scale-95 sm:left-2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next certificate"
            className="absolute right-0 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#070b16]/85 text-slate-200 backdrop-blur-md transition-all hover:border-purple-400/60 hover:text-white active:scale-95 sm:right-2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Certificates */}
          {CERTIFICATES.map((cert, idx) => {
            const isCenter = idx === activeIndex;
            const isPrev = idx === prevIndex && total > 1;
            const isNext = idx === nextIndex && total > 2;

            if (!isCenter && !isPrev && !isNext) return null;

            const targetX = isCenter ? "0%" : isPrev ? "-62%" : "62%";
            const targetScale = isCenter ? 1 : 0.74;
            const targetRotateY = reducedMotion
              ? 0
              : isCenter
              ? 0
              : isPrev
              ? 30
              : -30;
            const targetOpacity = isCenter ? 1 : 0.5;

            return (
              <motion.div
                key={cert.id}
                drag={isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={isCenter ? handleDragEnd : undefined}
                onClick={() => {
                  if (isCenter) {
                    setFullscreenOpen(true);
                  } else if (isPrev) {
                    goPrev();
                  } else if (isNext) {
                    goNext();
                  }
                }}
                animate={{
                  x: targetX,
                  scale: targetScale,
                  rotateY: targetRotateY,
                  opacity: targetOpacity,
                }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.48,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformStyle: "preserve-3d" }}
                className={`absolute flex h-full w-[82%] max-w-[540px] cursor-pointer items-center justify-center rounded-2xl border p-2.5 sm:p-3 ${
                  isCenter
                    ? "z-20 border-purple-400/60 bg-[#080d1e]/95 shadow-[0_0_55px_rgba(168,85,247,0.34)]"
                    : "z-10 hidden border-white/15 bg-[#060a16]/85 md:flex"
                }`}
              >
                <Image
                  src={cert.imagePath}
                  alt={cert.title}
                  width={1000}
                  height={720}
                  unoptimized
                  draggable={false}
                  className="h-full w-full rounded-xl object-contain select-none"
                />

                {isCenter && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#050814]/85 px-3 py-1 font-mono text-[10px] tracking-wider text-slate-200 uppercase backdrop-blur-md"
                  >
                    <Maximize2 className="h-3 w-3 text-purple-300" />
                    <span>Expand</span>
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Thumbnail Strip */}
        <div className="mt-6 flex items-center justify-center gap-3">
          {CERTIFICATES.map((cert, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${cert.title}`}
                className={`relative h-12 w-18 overflow-hidden rounded-lg border bg-[#060b18] p-1 transition-all sm:h-14 sm:w-20 ${
                  isActive
                    ? "scale-105 border-purple-400 shadow-[0_0_18px_rgba(168,85,247,0.45)]"
                    : "border-white/15 opacity-55 hover:opacity-90"
                }`}
              >
                <Image
                  src={cert.imagePath}
                  alt=""
                  width={120}
                  height={85}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </button>
            );
          })}
        </div>

        {/* Active Certificate Details Below (Smooth Fade) */}
        <div className="mx-auto mt-6 min-h-[116px] max-w-2xl text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCert.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.25 }}
              className="space-y-2"
            >
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {currentCert.title}
              </h3>

              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-purple-300" />
                  {currentCert.issuer}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-cyan-300" />
                  {currentCert.date}
                </span>
                {currentCert.credentialId && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                    <Hash className="h-3.5 w-3.5 text-purple-300" />
                    {currentCert.credentialId}
                  </span>
                )}
              </div>

              {currentCert.learned && (
                <p className="text-sm text-slate-300 sm:text-base">
                  {currentCert.learned}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Full-Screen Certificate Lightbox */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {fullscreenOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={currentCert.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setFullscreenOpen(false)}
                className="fixed inset-0 z-[999] flex items-center justify-center bg-[#040711]/95 p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-purple-400/45 bg-[#060b18] shadow-[0_0_60px_rgba(168,85,247,0.3)]"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
                    <div>
                      <span className="font-mono text-xs text-purple-300 uppercase">
                        {currentCert.category} · {currentCert.type} ·{" "}
                        {currentCert.date}
                      </span>
                      <h3 className="mt-0.5 font-display text-xl font-bold text-white sm:text-2xl">
                        {currentCert.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setFullscreenOpen(false)}
                      aria-label="Close certificate"
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-white/25 bg-white/[0.06] px-4 py-2 font-mono text-xs text-white uppercase hover:bg-white/[0.14] active:scale-95"
                    >
                      <X className="h-4 w-4" />
                      <span>Close</span>
                    </button>
                  </div>

                  <div className="flex-1 space-y-5 overflow-y-auto p-6">
                    <div className="flex w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#040711] p-3">
                      <Image
                        src={currentCert.imagePath}
                        alt={currentCert.title}
                        width={1200}
                        height={850}
                        unoptimized
                        className="h-auto max-h-[64vh] w-full object-contain"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-5">
                      <div className="space-y-1.5 text-sm text-slate-200">
                        <p>
                          <strong>Issuer:</strong> {currentCert.issuer}
                        </p>
                        {currentCert.credentialId && (
                          <p className="font-mono text-xs text-purple-200">
                            ID: {currentCert.credentialId}
                          </p>
                        )}
                        {currentCert.learned && (
                          <p className="text-slate-300">
                            <strong>Topics:</strong> {currentCert.learned}
                          </p>
                        )}
                      </div>

                      {currentCert.linkedinUrl && (
                        <a
                          href={currentCert.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-blue-400/40 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-blue-100 transition-colors hover:bg-blue-500/25"
                        >
                          <LinkedinIcon className="h-3.5 w-3.5" />
                          <span>LinkedIn</span>
                          <ExternalLink className="h-3 w-3 opacity-75" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
