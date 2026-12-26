"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { playTypingClick } from "@/lib/sound";

const CODE_LINES = [
  "class Developer {",
  '  string name = "Your Name";',
  '  string college = "Your College";',
  '  string branch = "Your Degree";',
  '  string learning = "New skills, every day...";',
  "  // Small steps today,",
  "  // big dreams tomorrow.",
  "};",
];

const FULL_CODE = CODE_LINES.join("\n");

function highlightCppLine(line: string) {
  const commentIdx = line.indexOf("//");
  if (commentIdx !== -1) {
    const before = line.slice(0, commentIdx);
    const comment = line.slice(commentIdx);
    return (
      <>
        {highlightCppTokens(before)}
        <span className="text-slate-500 italic">{comment}</span>
      </>
    );
  }
  return highlightCppTokens(line);
}

function highlightCppTokens(segment: string) {
  const tokenRegex = /("[^"]*"|\b(?:class|string)\b|[{}[\]();=])/g;
  const parts = segment.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('"') && part.endsWith('"')) {
      return (
        <span key={idx} className="text-emerald-300">
          {part}
        </span>
      );
    }
    if (part === "class" || part === "string") {
      return (
        <span key={idx} className="text-violet-300">
          {part}
        </span>
      );
    }
    if (/^[{}[\]();=]$/.test(part)) {
      return (
        <span key={idx} className="text-cyan-400">
          {part}
        </span>
      );
    }
    return (
      <span key={idx} className="text-slate-200">
        {part}
      </span>
    );
  });
}

interface CppCodeWindowProps {
  startTyping: boolean;
  soundEnabled: boolean;
  reducedMotion: boolean;
}

export function CppCodeWindow({
  startTyping,
  soundEnabled,
  reducedMotion,
}: CppCodeWindowProps) {
  const [charCount, setCharCount] = useState(0);
  const [compiling, setCompiling] = useState(false);
  const [compileProgress, setCompileProgress] = useState(0);
  const [hasFinishedOnce, setHasFinishedOnce] = useState(false);

  const soundRef = useRef(soundEnabled);
  const firstRunRef = useRef(true);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    if (!startTyping) return;

    if (reducedMotion) {
      const id = requestAnimationFrame(() => {
        setCharCount(FULL_CODE.length);
        setCompiling(false);
        setHasFinishedOnce(true);
      });
      return () => cancelAnimationFrame(id);
    }

    let cancelled = false;
    let timerId: ReturnType<typeof setTimeout>;

    const runCycle = () => {
      if (cancelled) return;
      setCompiling(false);
      setCompileProgress(0);

      let idx = 0;
      const typeNext = () => {
        if (cancelled) return;
        idx++;
        setCharCount(idx);

        if (firstRunRef.current && idx % 3 === 0) {
          playTypingClick(soundRef.current);
        }

        if (idx < FULL_CODE.length) {
          timerId = setTimeout(typeNext, 26);
        } else {
          firstRunRef.current = false;
          setHasFinishedOnce(true);
          setCompiling(true);
          let prog = 0;
          const stepCompile = () => {
            if (cancelled) return;
            prog += 8;
            if (prog >= 100) {
              setCompileProgress(100);
              timerId = setTimeout(() => {
                if (!cancelled) {
                  setCharCount(0);
                  runCycle();
                }
              }, 5000);
            } else {
              setCompileProgress(prog);
              timerId = setTimeout(stepCompile, 75);
            }
          };
          timerId = setTimeout(stepCompile, 120);
        }
      };

      timerId = setTimeout(typeNext, 120);
    };

    runCycle();

    return () => {
      cancelled = true;
      clearTimeout(timerId);
    };
  }, [startTyping, reducedMotion]);

  const visibleLines = FULL_CODE.slice(0, charCount).split("\n");

  return (
    <div className="w-full">
      <div className="glass-panel flex h-[285px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#4295EA]/35 p-5 shadow-2xl sm:h-[300px] xl:h-[315px] xl:p-6">
        <div>
          <div className="mb-3.5 flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/70" />
            </div>
            <span className="font-mono text-xs text-slate-400">
              developer.cpp
            </span>
          </div>

          <pre className="overflow-x-auto font-mono text-[13px] leading-[1.65] whitespace-pre xl:text-[14px] 2xl:text-[15px]">
            {visibleLines.map((line, i) => (
              <div key={i} className="min-h-[1.65em]">
                {highlightCppLine(line)}
                {i === visibleLines.length - 1 && !compiling && (
                  <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-cyan-400 align-middle" />
                )}
              </div>
            ))}
          </pre>
        </div>

        <div className="h-7 border-t border-white/10 pt-2">
          {compiling ? (
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-cyan-300">
              <span className="shrink-0">compiling new skills</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-75"
                  style={{ width: `${compileProgress}%` }}
                />
              </div>
              <span className="w-8 text-right text-slate-300">
                {compileProgress}%
              </span>
            </div>
          ) : (
            <p className="font-mono text-[11px] text-slate-500">
              C++20 • Ready
            </p>
          )}
        </div>
      </div>

      {/* Line directly below the code card */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={
          hasFinishedOnce ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
        }
        transition={{ duration: reducedMotion ? 0.01 : 0.6, ease: "easeOut" }}
        className="mt-4 text-center font-cormorant text-lg font-medium text-slate-100 italic drop-shadow-[0_0_16px_rgba(66,149,234,0.65)] sm:text-xl"
      >
        &ldquo;Not there yet, but no longer where I started.&rdquo;
      </motion.p>
    </div>
  );
}
