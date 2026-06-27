"use client";

import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import Timeline from "../ui/Timeline";
import { MONTHS } from "@/lib/constants";

export default function CourseJourney() {
  return (
    <section className="bg-bg border-b border-border-custom relative overflow-hidden" id="journey">
      {/* Header section with padding to look separate from the horizontal scroll viewport */}
      <div className="pt-24 pb-8">
        <Container>
          <div className="max-w-3xl">
            <SectionLabel>Curriculum Architecture</SectionLabel>
            <SectionTitle>The 6-Month Drafting Roadmap.</SectionTitle>
            <p className="font-sans text-base md:text-lg text-ink-muted leading-relaxed mt-4">
              A comprehensive progression from the core physics of contract law to setting up a high-yield global freelance entity. Each month represents a specific deal vertical and deliverable asset.
            </p>
          </div>
        </Container>
      </div>

      {/* Full width Horizontal Scroll / Pinned Timeline */}
      <div className="w-full">
        <Timeline items={MONTHS} />
      </div>
    </section>
  );
}
