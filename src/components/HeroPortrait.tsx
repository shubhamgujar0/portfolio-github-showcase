"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Camera } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

interface HeroPortraitProps {
  heroMouseX: MotionValue<number>;
  heroMouseY: MotionValue<number>;
  scrollParallaxY: MotionValue<number>;
}

export function HeroPortrait({
  heroMouseX,
  heroMouseY,
  scrollParallaxY,
}: HeroPortraitProps) {
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [hovered, setHovered] = useState(false);

  const cardMouseX = useMotionValue(50);
  const cardMouseY = useMotionValue(50);

  const springConfig = { stiffness: 150, damping: 24, mass: 0.5 };
  const rotateX = useSpring(
    useTransform(heroMouseY, [-0.5, 0.5], [5.5, -5.5]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(heroMouseX, [-0.5, 0.5], [-6.5, 6.5]),
    springConfig
  );
  const translateX = useSpring(
    useTransform(heroMouseX, [-0.5, 0.5], [-10, 10]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(heroMouseY, [-0.5, 0.5], [-8, 8]),
    springConfig
  );

  const lightGradient = useMotionTemplate`radial-gradient(320px circle at ${cardMouseX}% ${cardMouseY}%, rgba(103, 232, 249, 0.18), transparent 70%)`;

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (fine && !reduced) {
      const id = requestAnimationFrame(() => setIsFinePointer(true));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    cardMouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    cardMouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
      style={{
        y: scrollParallaxY,
        perspective: 1100,
      }}
      className="mx-auto w-full max-w-sm lg:col-span-5 lg:ml-auto lg:max-w-[430px]"
    >
      {/* Idle subtle floating suspension */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <motion.div
          onMouseEnter={() => isFinePointer && setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            cardMouseX.set(50);
            cardMouseY.set(50);
          }}
          onMouseMove={handleCardMove}
          style={
            isFinePointer
              ? {
                  rotateX,
                  rotateY,
                  x: translateX,
                  y: translateY,
                  transformStyle: "preserve-3d",
                }
              : undefined
          }
          animate={{ scale: hovered ? 1.02 : 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="group relative"
        >
          {/* Ambient Cyan/Blue Rim Lighting */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/22 via-cyan-500/12 to-violet-600/20 opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* Architectural Frame */}
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#080d1a]/85 p-3 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            {/* Soft Cursor-Responsive Specular Reflection */}
            {isFinePointer && (
              <motion.div
                aria-hidden="true"
                style={{ background: lightGradient }}
                className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ${
                  hovered ? "opacity-100" : "opacity-0"
                }`}
              />
            )}

            {/* Corner Reticles */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 z-20 h-3 w-3 border-t border-l border-cyan-400/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 right-2.5 z-20 h-3 w-3 border-t border-r border-cyan-400/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-3 w-3 border-b border-l border-violet-400/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 bottom-2.5 z-20 h-3 w-3 border-r border-b border-violet-400/60"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#060913]">
              {PERSONAL_INFO.portraitImage ? (
                <Image
                  src={PERSONAL_INFO.portraitImage}
                  alt={PERSONAL_INFO.fullName}
                  fill
                  priority
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                  <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                    <span>Portrait Slot</span>
                    <span className="text-cyan-400/80">4 : 5</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-cyan-300/80">
                      <Camera className="h-7 w-7" />
                    </div>
                    <p className="font-display text-base font-semibold tracking-wide text-slate-200">
                      Professional Portrait
                    </p>
                    <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-slate-400">
                      Place your real photograph at{" "}
                      <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-cyan-300">
                        public/images/my-photo.svg
                      </code>
                    </p>
                  </div>

                  <div className="w-full border-t border-white/[0.06] pt-3 font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                    {PERSONAL_INFO.displayName}
                  </div>
                </div>
              )}

              {/* Bottom editorial depth fade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060913]/85 to-transparent"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
