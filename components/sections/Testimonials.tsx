"use client";

import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import { TESTIMONIALS } from "@/lib/constants";
import { useReveal } from "@/hooks/useReveal";

export default function Testimonials() {
  const revealRef = useReveal();

  return (
    <section
      ref={revealRef}
      className="py-section bg-surface border-b border-border-custom relative overflow-hidden"
      id="testimonials"
    >
      <Container>
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-8">
            <SectionLabel>Student Outcomes</SectionLabel>
            <SectionTitle>Real portfolios. Real contracts.</SectionTitle>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end">
            <p className="font-sans text-base text-ink-muted leading-relaxed max-w-[36ch]">
              We do not ask for anonymous comments. These are the verified career transformations of our course graduates.
            </p>
          </div>
        </div>

        {/* Static Editorial Layout (No Carousels) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {TESTIMONIALS.map((testimonial, index) => {
            const isMiddle = index === 1;

            return (
              <div
                key={index}
                className={`border border-border-custom p-8 flex flex-col justify-between rounded-[2px] transition-all duration-300 hover:border-gold relative ${
                  isMiddle ? "bg-bg/30 border-gold/40" : "bg-bg/10"
                }`}
              >
                {/* Large Decorative Quote Mark */}
                <span className="font-serif text-gold text-5xl font-bold leading-none select-none absolute top-4 left-6 opacity-30">
                  &ldquo;
                </span>

                <div className="pt-6 relative z-10">
                  {/* Quote text */}
                  <blockquote className="font-sans text-sm md:text-base text-ink leading-relaxed italic mb-8">
                    {testimonial.quote}
                  </blockquote>
                </div>

                {/* Attribution */}
                <div className="border-t border-border-custom/80 pt-4 flex flex-col items-start w-full">
                  <span className="font-serif text-lg font-semibold text-navy">
                    {testimonial.author}
                  </span>
                  <span className="font-sans text-xs text-ink-muted">
                    {testimonial.designation}
                  </span>
                  <span className="font-mono text-[9px] text-gold font-bold tracking-widest uppercase mt-2">
                    {testimonial.cohort}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
