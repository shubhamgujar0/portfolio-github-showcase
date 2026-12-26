"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface PixelParticle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  activeAlpha: number;
}

const FIRST_NAME = "YOUR".split("");
const LAST_NAME = "NAME".split("");

export function PixelName() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const particlesRef = useRef<PixelParticle[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const rafRef = useRef<number | null>(null);
  const [interactiveReady, setInteractiveReady] = useState(false);

  const samplePixels = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);

    const offscreen = document.createElement("canvas");
    offscreen.width = Math.floor(rect.width);
    offscreen.height = Math.floor(rect.height);
    const octx = offscreen.getContext("2d");
    if (!octx) return;

    const allChars = [...FIRST_NAME, ...LAST_NAME];
    octx.textBaseline = "top";

    allChars.forEach((ch, index) => {
      const el = charRefs.current[index];
      if (!el) return;
      const elRect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      const fontSize = parseFloat(style.fontSize);
      octx.font = `700 ${fontSize}px ${style.fontFamily}`;

      const x = elRect.left - rect.left;
      const y = elRect.top - rect.top;

      // Match the cyan/blue/silver digital highlight palette
      octx.fillStyle = index < FIRST_NAME.length ? "#e2e8f0" : "#67e8f9";
      octx.fillText(ch, x, y);
    });

    const imgData = octx.getImageData(
      0,
      0,
      offscreen.width,
      offscreen.height
    ).data;

    const step = 5;
    const sampled: PixelParticle[] = [];
    const palette = [
      "rgba(103, 232, 249, 0.9)", // cyan-300
      "rgba(96, 165, 250, 0.9)",  // blue-400
      "rgba(226, 232, 240, 0.85)", // silver
      "rgba(167, 139, 250, 0.85)", // violet-400
    ];

    for (let y = 0; y < offscreen.height; y += step) {
      for (let x = 0; x < offscreen.width; x += step) {
        const idx = (y * offscreen.width + x) * 4;
        if (imgData[idx + 3] > 110) {
          sampled.push({
            homeX: x,
            homeY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            color: palette[(x + y) % palette.length],
            size: 1.8,
            activeAlpha: 0,
          });
        }
      }
    }

    particlesRef.current = sampled;
  }, []);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFine || reduced) return;

    let cancelled = false;
    const init = async () => {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      if (cancelled) return;
      const timer = setTimeout(() => {
        if (!cancelled) {
          samplePixels();
          setInteractiveReady(true);
        }
      }, 950);
      return () => clearTimeout(timer);
    };

    init();

    const onResize = () => samplePixels();
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [samplePixels]);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafRef.current = null;
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        rafRef.current = null;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      const pointer = pointerRef.current;
      const radius = 52;
      const radiusSq = radius * radius;
      let anyActive = pointer.active;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let nearCursor = false;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq && distSq > 0.01) {
            nearCursor = true;
            const dist = Math.sqrt(distSq);
            const falloff = (radius - dist) / radius;
            const angle = Math.atan2(dy, dx);
            // Controlled, localized displacement
            p.vx += Math.cos(angle) * falloff * 1.65;
            p.vy += Math.sin(angle) * falloff * 1.65 - falloff * 0.35;
            p.activeAlpha = Math.min(1, p.activeAlpha + 0.22);
          }
        }

        // Smooth spring reconstruction back to letter stroke
        const homeDx = p.homeX - p.x;
        const homeDy = p.homeY - p.y;
        p.vx += homeDx * 0.14;
        p.vy += homeDy * 0.14;
        p.vx *= 0.78;
        p.vy *= 0.78;

        p.x += p.vx;
        p.y += p.vy;

        if (!nearCursor) {
          p.activeAlpha = Math.max(0, p.activeAlpha - 0.06);
        }

        if (
          p.activeAlpha > 0.02 ||
          Math.abs(homeDx) > 0.25 ||
          Math.abs(homeDy) > 0.25
        ) {
          anyActive = true;
          ctx.globalAlpha = p.activeAlpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }

      ctx.globalAlpha = 1;

      if (anyActive) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactiveReady || !containerRef.current) return;
    if (particlesRef.current.length === 0) samplePixels();

    const rect = containerRef.current.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
    startLoop();
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
    if (interactiveReady) startLoop();
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative inline-block cursor-default select-none"
    >
      {/* Crisp Accessible Vector Typography — always sharp and readable */}
      <h1 aria-label="Your Name" className="font-display font-bold">
        <span className="flex flex-wrap overflow-hidden text-5xl leading-[1.02] tracking-[0.08em] sm:text-7xl xl:text-[5.5rem]">
          {FIRST_NAME.map((char, idx) => (
            <motion.span
              key={`fn-${idx}`}
              ref={(el) => {
                charRefs.current[idx] = el;
              }}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.08 + idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent"
            >
              {char}
            </motion.span>
          ))}
        </span>

        <span className="mt-2 flex flex-wrap overflow-hidden text-5xl leading-[1.02] tracking-[0.08em] sm:mt-3 sm:text-7xl xl:text-[5.5rem]">
          {LAST_NAME.map((char, idx) => (
            <motion.span
              key={`ln-${idx}`}
              ref={(el) => {
                charRefs.current[FIRST_NAME.length + idx] = el;
              }}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.34 + idx * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent"
            >
              {char}
            </motion.span>
          ))}
        </span>
      </h1>

      {/* Localized Digital Pixel Dispersion Overlay */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
