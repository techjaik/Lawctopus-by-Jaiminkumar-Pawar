"use client";

import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import Badge from "../ui/Badge";
import { ASSIGNMENTS } from "@/lib/constants";
import { useReveal } from "@/hooks/useReveal";

export default function Assignments() {
  const revealRef = useReveal();

  return (
    <section
      ref={revealRef}
      className="py-section bg-bg border-b border-border-custom relative overflow-hidden"
      id="assignments"
    >
      <Container>
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-8">
            <SectionLabel>Client Simulations</SectionLabel>
            <SectionTitle>Practical projects. No theoretical exams.</SectionTitle>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end">
            <p className="font-sans text-base text-ink-muted leading-relaxed max-w-[36ch]">
              You will build your professional reputation by completing 4 major drafting assignments. Each project is designed to simulate a real-world client brief.
            </p>
          </div>
        </div>

        {/* Asymmetric Assignment List */}
        <div className="flex flex-col gap-12">
          {ASSIGNMENTS.map((assignment, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={assignment.id}
                className={`border border-border-custom bg-surface p-8 md:p-12 rounded-[2px] transition-all duration-300 hover:border-gold hover:shadow-lg flex flex-col md:flex-row gap-8 items-start justify-between relative overflow-hidden ${
                  !isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Visual Index Background Watermark */}
                <div className="absolute right-4 bottom-4 md:right-8 md:bottom-8 font-mono text-[90px] font-bold text-gold/[0.12] select-none leading-none -z-0">
                  0{index + 1}
                </div>

                {/* Main Content Column */}
                <div className="flex-1 max-w-[65ch] relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-mono text-xs font-semibold text-gold tracking-widest uppercase">
                      ASSIGNMENT 0{index + 1}
                    </span>
                    <Badge variant="outline">SIMULATION</Badge>
                  </div>

                  <h3 className="text-serif text-2xl md:text-3xl font-medium text-navy mb-4">
                    {assignment.title}
                  </h3>

                  <p className="font-sans text-sm md:text-base text-ink-muted leading-relaxed mb-6">
                    {assignment.description}
                  </p>

                  {/* Skills Acquired List */}
                  <div className="flex flex-wrap gap-2 mb-6 md:mb-0">
                    {assignment.skillsAcquired.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="font-mono text-[10px] bg-bg border border-border px-2.5 py-1 text-ink-muted rounded-[2px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Deliverable Sidebar (Weights: 1/3) */}
                <div className="w-full md:w-[280px] border-t md:border-t-0 md:border-l border-border-custom pt-6 md:pt-0 md:pl-8 flex flex-col justify-between h-full relative z-10 shrink-0">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-ink uppercase tracking-wider block mb-2">
                      Target Deliverable
                    </span>
                    <p className="font-sans text-xs md:text-sm text-ink-muted leading-relaxed font-medium mb-6">
                      {assignment.deliverable}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                    <span className="font-mono text-[9px] text-gold font-bold uppercase tracking-wider">
                      Reviewed with Redlines
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
