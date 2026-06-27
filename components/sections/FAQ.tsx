"use client";

import { useState } from "react";
import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import AccordionItem from "../ui/Accordion";
import { FAQ_ITEMS } from "@/lib/constants";
import { useReveal } from "@/hooks/useReveal";

export default function FAQ() {
  const revealRef = useReveal();
  const [activeIndex, setActiveIndex] = useState<number>(0); // First item open by default

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <section
      ref={revealRef}
      className="py-section bg-surface border-b border-border-custom relative overflow-hidden"
      id="faq"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left Column: Heading (Weight: 4/12) */}
          <div className="lg:col-span-4 flex flex-col justify-start items-start">
            <SectionLabel>FAQ</SectionLabel>
            <SectionTitle className="mb-4">Common inquiries.</SectionTitle>
            <p className="font-sans text-sm md:text-base text-ink-muted leading-relaxed max-w-[32ch]">
              Have questions about qualifications, syllabus, feedback, or payment methods? Find answers here or reach out at courses@lawctopus.com.
            </p>
          </div>

          {/* Right Column: Accordions (Weight: 8/12) */}
          <div className="lg:col-span-8 flex flex-col w-full border-t border-border-custom">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
                id={`faq-${index}`}
                question={item.question}
                answer={item.answer}
                isOpen={activeIndex === index}
                onToggle={() => handleToggle(index)}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
