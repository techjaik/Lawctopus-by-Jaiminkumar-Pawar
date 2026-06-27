"use client";

import { useState, useEffect } from "react";
import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { useReveal } from "@/hooks/useReveal";

export default function FinalCTA() {
  const revealRef = useReveal();
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <section
      ref={revealRef}
      className="py-20 md:py-32 dark-bg text-white border-b border-dark-border relative overflow-hidden"
    >
      <Container className="relative z-10 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <SectionLabel dark>Enrollment Closing</SectionLabel>

        {/* H2 Title */}
        <SectionTitle dark className="max-w-[18ch] mb-6">
          Architect the future of your legal career.
        </SectionTitle>

        {/* Subtitle */}
        <p className="font-sans text-base md:text-lg text-gray-400 max-w-[54ch] mb-10 leading-relaxed">
          Join Cohort 2026. Secure lifetime template libraries, individual line-by-line corporate feedback, and the full legal freelancing masterclass.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a href="#pricing" className="w-full sm:w-auto">
            <Button variant="gold" size="lg" className="w-full" pulse>
              Register &bull; {currentYear} Cohort
            </Button>
          </a>
        </div>

        {/* Dynamic details */}
        <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-6 font-mono text-xs text-gray-500">
          <span>COHORT SIZE: CAPPED AT 120</span>
          <span className="hidden sm:inline">|</span>
          <span>START DATE: AUGUST 15, 2026</span>
          <span className="hidden sm:inline">|</span>
          <span>REFUNDS: 30-DAY ASSURANCE</span>
        </div>
      </Container>

      {/* Grid line layout backgrounds for a premium legal grid design */}
      <div className="absolute left-[15%] top-0 bottom-0 w-[1px] bg-dark-border/40 pointer-events-none" />
      <div className="absolute right-[15%] top-0 bottom-0 w-[1px] bg-dark-border/40 pointer-events-none" />
    </section>
  );
}
