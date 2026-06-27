"use client";

import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import Badge from "../ui/Badge";
import { WHY_CHOOSE_COURSE } from "@/lib/constants";
import { useReveal } from "@/hooks/useReveal";

export default function WhyCourse() {
  const revealRef = useReveal();

  return (
    <section
      ref={revealRef}
      className="py-section border-b border-border-custom relative overflow-hidden"
      id="why-course"
    >
      <Container>
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-6">
            <SectionLabel>The Educational Gap</SectionLabel>
            <SectionTitle>Why other legal courses fail.</SectionTitle>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-end">
            <p className="font-sans text-base md:text-lg text-ink-muted leading-relaxed max-w-[50ch]">
              Traditional legal education rewards memorization over craftsmanship. We redesigned our entire curriculum around a single question: *Will this client hire you again?*
            </p>
          </div>
        </div>

        {/* Asymmetric 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {WHY_CHOOSE_COURSE.map((item, index) => {
            const isSecond = index === 1;
            const isThird = index === 2;

            return (
              <div
                key={index}
                className={`border border-border-custom bg-surface p-8 flex flex-col justify-between rounded-[2px] transition-all duration-300 hover:border-gold hover:shadow-md ${
                  isSecond 
                    ? "lg:translate-y-4 lg:hover:translate-y-[12px] hover:translate-y-[-4px]" 
                    : isThird 
                    ? "lg:-translate-y-4 lg:hover:translate-y-[-20px] hover:translate-y-[-4px]" 
                    : "translate-y-0 hover:translate-y-[-4px]"
                }`}
              >
                <div>
                  {/* Top Metric & Index */}
                  <div className="flex justify-between items-center mb-8 border-b border-border-custom pb-4">
                    <span className="font-mono text-xs text-ink-muted">0{index + 1} / PROGRAM</span>
                    <Badge variant="tint">{item.metric}</Badge>
                  </div>

                  {/* Title */}
                  <h3 className="text-serif text-2xl font-medium text-navy mb-4 leading-tight">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-sm md:text-base text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Editorial signpost at bottom */}
                <div className="mt-8 pt-4 border-t border-border-custom/50 flex justify-between items-center">
                  <span className="font-mono text-[10px] text-ink-muted uppercase">LAWCTOPUS ACADEMY</span>
                  <span className="text-gold font-serif text-lg font-bold">&rarr;</span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>

      {/* Background aesthetics */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none -z-10" />
    </section>
  );
}
