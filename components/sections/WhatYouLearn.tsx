"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import { CONTRACT_CARDS } from "@/lib/constants";
import { useReveal } from "@/hooks/useReveal";

type CategoryFilter = "all" | "corporate" | "commercial" | "tech";

export default function WhatYouLearn() {
  const revealRef = useReveal();
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");

  const CATEGORIES = [
    { id: "all", label: "All Contracts" },
    { id: "corporate", label: "Corporate & IP" },
    { id: "commercial", label: "Commercial Ops" },
    { id: "tech", label: "Tech & Digital" },
  ] as const;

  const filteredCards = CONTRACT_CARDS.filter((card) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "corporate") {
      return ["Corporate Finance", "Startup Law", "Intellectual Property"].includes(card.category);
    }
    if (activeCategory === "commercial") {
      return ["Commercial Operations", "Employment Law"].includes(card.category);
    }
    if (activeCategory === "tech") {
      return ["Confidentiality", "Technology Law", "E-Commerce"].includes(card.category);
    }
    return true;
  });

  // Stagger animate cards on category change
  useEffect(() => {
    const cards = gridRef.current?.children;
    if (!cards || cards.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.fromTo(
      cards,
      { opacity: 0, y: 15, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
        stagger: 0.05,
        overwrite: "auto",
      }
    );
  }, [activeCategory]);

  return (
    <section
      ref={revealRef}
      className="py-section bg-surface border-b border-border-custom relative overflow-hidden"
      id="syllabus"
    >
      <Container>
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-7">
            <SectionLabel>Drafting Portfolio</SectionLabel>
            <SectionTitle>24+ contracts you will master.</SectionTitle>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="font-sans text-base md:text-lg text-ink-muted leading-relaxed max-w-[45ch]">
              You will not just read these contracts. You will draft them from scratch, review them for hidden liabilities, and defend them in simulated negotiations.
            </p>
          </div>
        </div>

        {/* Dynamic Category Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-12 pb-2 border-b border-border-custom/50">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`font-mono text-[10px] md:text-xs uppercase tracking-wider px-4 py-2 border rounded-[2px] transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-navy text-white border-navy font-semibold shadow-sm"
                  : "bg-transparent text-ink-muted border-border hover:border-gold hover:text-gold"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry-Style Grid (3 columns on desktop, 2 on tablet, 1 on mobile) */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[350px]"
        >
          {filteredCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={`${card.title}-${index}`}
                className="border border-border-custom bg-bg/20 p-6 flex flex-col justify-between items-start rounded-[2px] transition-all duration-300 hover:border-gold hover:translate-y-[-3px] hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)] group cursor-default"
              >
                <div className="w-full">
                  {/* Top Header info */}
                  <div className="flex justify-between items-center w-full mb-6">
                    <span className="font-mono text-[10px] text-ink-muted uppercase tracking-wider">
                      {card.category}
                    </span>
                    <Icon className="w-5 h-5 text-ink-muted group-hover:text-gold transition-colors duration-300 stroke-[1.25]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-serif text-xl font-medium text-navy mb-3">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-sm text-ink-muted leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>

                {/* Bottom line marker */}
                <div className="w-full border-t border-border-custom/50 pt-4 flex justify-between items-center">
                  <span className="font-mono text-[9px] text-ink-muted uppercase">Asset Template</span>
                  <span className="font-mono text-[9px] text-gold font-bold">READY</span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
