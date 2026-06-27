"use client";

import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import Badge from "../ui/Badge";
import { CAREER_SUPPORT } from "@/lib/constants";
import { useReveal } from "@/hooks/useReveal";

export default function CareerSupport() {
  const revealRef = useReveal();

  return (
    <section
      ref={revealRef}
      className="py-section bg-bg border-b border-border-custom relative overflow-hidden"
      id="career-support"
    >
      <Container>
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-8">
            <SectionLabel>Professional Outplacement</SectionLabel>
            <SectionTitle>Engineered for employment &amp; client acquisition.</SectionTitle>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end">
            <p className="font-sans text-base text-ink-muted leading-relaxed max-w-[36ch]">
              Drafting expertise is secondary to commercial viability. We train you to package, market, and distribute your legal drafting skills globally.
            </p>
          </div>
        </div>

        {/* 4-Step Career Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Decorative Connecting Line for Desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[1px] bg-border-dark -z-10" />

          {CAREER_SUPPORT.map((step, index) => (
            <div
              key={index}
              className="border border-border-custom bg-surface p-6 flex flex-col justify-between rounded-[2px] transition-all duration-300 hover:border-gold hover:translate-y-[-4px] hover:shadow-md h-full relative"
            >
              {/* Step indicator */}
              <div className="flex justify-between items-center mb-6">
                <span className="font-mono text-xs font-bold text-gold bg-bg px-2.5 py-1 border border-border rounded-[2px] select-none">
                  {step.step}
                </span>
                <Badge variant="outline">CAREER</Badge>
              </div>

              {/* Title */}
              <div className="mb-4">
                <h3 className="text-serif text-lg font-semibold text-navy mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="font-sans text-xs md:text-sm text-ink-muted leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Outcome Badge */}
              <div className="border-t border-border-custom/50 pt-4 mt-6">
                <span className="font-mono text-[9px] text-ink-muted uppercase tracking-wider block mb-1">
                  Target Outcome
                </span>
                <span className="font-sans text-xs font-bold text-navy">
                  {step.outcome}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
