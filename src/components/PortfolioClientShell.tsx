"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { MotionConfig } from "framer-motion";
import { CustomCursor } from "./CustomCursor";
import { Navbar } from "./Navbar";
import { GlobalLivingBackground } from "./HeroScene3D";
import { HeroSection } from "./HeroSection";
import { AboutEducationSection } from "./AboutEducationSection";
import { SkillsSection } from "./SkillsSection";
import { CertificatesSection } from "./CertificatesSection";
import { PersonalityVisionContactSection } from "./PersonalityVisionContactSection";
import { unlockAudio } from "@/lib/sound";

export function PortfolioClientShell() {
  const [introComplete, setIntroComplete] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const userMutedRef = useRef(false);

  // Unlock & enable sound on visitor's first click, tap, or key press (unless muted)
  useEffect(() => {
    const onFirstInteraction = () => {
      unlockAudio();
      if (!userMutedRef.current) {
        setSoundEnabled(true);
      }
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
    };

    window.addEventListener("pointerdown", onFirstInteraction, { passive: true });
    window.addEventListener("keydown", onFirstInteraction, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
    };
  }, []);

  const handleToggleSound = useCallback(() => {
    unlockAudio();
    setSoundEnabled((prev) => {
      const next = !prev;
      userMutedRef.current = !next;
      return next;
    });
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#05070d]">
        {/* Single fixed Living Digital Future background across all sections */}
        <GlobalLivingBackground />

        <CustomCursor />

        <Navbar
          visible={introComplete}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        <main id="main-content" className="relative">
          <HeroSection
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onIntroComplete={handleIntroComplete}
            introComplete={introComplete}
          />
          <AboutEducationSection />
          <SkillsSection soundEnabled={soundEnabled} />
          <CertificatesSection />
          <PersonalityVisionContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
