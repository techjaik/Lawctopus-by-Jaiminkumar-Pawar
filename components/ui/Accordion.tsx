"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";

interface AccordionItemProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export default function AccordionItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    const chevron = chevronRef.current;
    if (!content) return;

    // Respect reduced motion: no height tween, instant jump
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let tweenContent: gsap.core.Tween;
    let tweenChevron: gsap.core.Tween;

    if (isOpen) {
      if (isReducedMotion) {
        gsap.set(content, { height: "auto" });
        gsap.set(chevron, { rotate: 180 });
      } else {
        tweenContent = gsap.to(content, {
          height: "auto",
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        });
        if (chevron) {
          tweenChevron = gsap.to(chevron, {
            rotate: 180,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      }
    } else {
      if (isReducedMotion) {
        gsap.set(content, { height: 0 });
        gsap.set(chevron, { rotate: 0 });
      } else {
        tweenContent = gsap.to(content, {
          height: 0,
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        });
        if (chevron) {
          tweenChevron = gsap.to(chevron, {
            rotate: 0,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      }
    }

    return () => {
      if (tweenContent) tweenContent.kill();
      if (tweenChevron) tweenChevron.kill();
    };
  }, [isOpen]);

  return (
    <div className="border-b border-border-custom last:border-b-0 py-5">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${id}`}
        id={`accordion-btn-${id}`}
        onClick={onToggle}
        className="w-full flex justify-between items-center text-left py-2 font-sans font-medium text-base md:text-lg text-ink hover:text-gold transition-colors focus:outline-none cursor-pointer"
      >
        <span className="pr-8">{question}</span>
        <span ref={chevronRef} className="text-ink-muted transition-colors">
          <ChevronDown className="w-5 h-5 shrink-0" />
        </span>
      </button>
      <div
        ref={contentRef}
        id={`accordion-content-${id}`}
        role="region"
        aria-labelledby={`accordion-btn-${id}`}
        className="overflow-hidden h-0"
      >
        <div className="pt-2 pb-4 text-ink-muted font-sans text-sm md:text-base leading-relaxed max-w-[65ch]">
          {answer}
        </div>
      </div>
    </div>
  );
}
