"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Container from "../ui/Container";
import Button from "../ui/Button";
import SectionLabel from "../ui/SectionLabel";
import { formatPrice } from "@/lib/utils";
import { PRICING_DETAILS } from "@/lib/constants";
import { ArrowDown } from "lucide-react";

type DraftType = "buyer" | "vendor" | "balanced";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const subheadRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLParagraphElement>(null);

  const [activeDraft, setActiveDraft] = useState<DraftType>("buyer");

  const DRAFTS: Record<DraftType, { title: string; text: string; note: string }> = {
    buyer: {
      title: "Indemnity (Buyer-Favored)",
      text: "The Provider shall indemnify, defend, and hold harmless the Buyer and its affiliates from and against any and all claims, liabilities, losses, damages, and expenses arising out of or relating to any breach of this agreement, regardless of fault.",
      note: "Loophole: Unilateral indemnity with zero liability caps. Highly risky for service providers."
    },
    vendor: {
      title: "Indemnity (Vendor-Favored)",
      text: "The Provider's total liability under this Agreement for any claims, regardless of form, shall be strictly capped at the total amount actually paid by the Buyer to the Provider in the three (3) months preceding the event giving rise to liability.",
      note: "Loophole: Capped too low, excluding IP infringement claims. Often rejected by enterprise clients."
    },
    balanced: {
      title: "Indemnity (Balanced / Neutral)",
      text: "Each party shall indemnify and hold harmless the other party from third-party claims arising out of the indemnifying party's gross negligence, willful misconduct, or material breach of confidentiality obligations, subject to the mutual liability cap.",
      note: "Standard: Mutual risk allocation. Common in standard commercial agreements."
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // 1. Eyebrow fades in
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        0.1
      );

      // 2. H1 lines mask-wipe from bottom
      tl.fromTo(
        ".hero-h1-line",
        { yPercent: 100 },
        { yPercent: 0, duration: 0.8, ease: "expo.out", stagger: 0.08 },
        0.2
      );

      // 3. Subhead fades up
      tl.fromTo(
        subheadRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        0.5
      );

      // 4. CTAs fade up
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        0.7
      );

      // 5. Stat pills slide in from bottom
      tl.fromTo(
        ".hero-pill",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "back.out(1.2)", stagger: 0.08 },
        0.9
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Handle draft change animations
  const handleDraftChange = (type: DraftType) => {
    if (activeDraft === type) return;

    const textEl = textContainerRef.current;
    if (!textEl) {
      setActiveDraft(type);
      return;
    }

    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isReducedMotion) {
      setActiveDraft(type);
      return;
    }

    // 1. Strike-through & fade out current text
    gsap.timeline()
      .to(textEl, {
        opacity: 0.3,
        textDecoration: "line-through",
        duration: 0.3,
        ease: "power2.inOut"
      })
      .call(() => {
        setActiveDraft(type);
      })
      // 2. Fade-in and highlight new text in gold, transitioning to standard text
      .to(textEl, {
        textDecoration: "none",
        opacity: 0,
        duration: 0.05
      })
      .to(textEl, {
        opacity: 1,
        color: "#C18A2D", // gold highlight
        duration: 0.4,
        ease: "power2.out"
      })
      .to(textEl, {
        color: "#1D2433", // fade back to dark-ink
        duration: 0.5,
        delay: 0.3
      });
  };

  return (
    <section
      ref={containerRef}
      className="page-bg relative min-h-[95vh] flex items-center pt-28 pb-16 overflow-hidden"
      id="hero"
    >
      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Eyebrow */}
          <div ref={eyebrowRef} className="opacity-0">
            <SectionLabel>6-Month Online Course &bull; Cohort 2026</SectionLabel>
          </div>

          {/* Mask-wiped Serif H1 */}
          <h1 className="text-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-[-0.02em] text-navy mb-6 select-none">
            <span className="block overflow-hidden py-1">
              <span className="hero-h1-line block">Master the Art of</span>
            </span>
            <span className="block overflow-hidden py-1">
              <span className="hero-h1-line block text-gold">Contract Drafting.</span>
            </span>
          </h1>

          {/* Subhead */}
          <div ref={subheadRef} className="opacity-0 mb-8 max-w-[62ch]">
            <p className="font-sans text-base md:text-lg text-ink-muted leading-relaxed">
              Transition from student to transactional expert. Learn to write, redline, and negotiate high-stakes commercial agreements under the guidance of top corporate counsel, and launch a global legal freelance career.
            </p>
          </div>

          {/* CTA Row */}
          <div ref={ctaRef} className="opacity-0 flex flex-wrap items-center gap-4 sm:gap-6 mb-12">
            <a href="#pricing">
              <Button variant="primary" size="lg" pulse>
                Enroll in Cohort 2026
              </Button>
            </a>
            <a
              href="#journey"
              className="group flex items-center gap-2 font-sans text-sm font-semibold text-ink hover:text-gold transition-colors duration-200"
            >
              View Curriculum
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </a>
          </div>

          {/* Floating Stat Pills */}
          <div
            ref={pillsRef}
            className="flex flex-wrap gap-3 items-center"
          >
            <div className="hero-pill opacity-0 border border-border bg-surface px-4 py-2 rounded-[2px] shadow-sm">
              <span className="font-mono text-xs text-ink-muted">Join</span>{" "}
              <span className="font-mono text-xs font-bold text-gold">20,000+ Students</span>
            </div>
            <div className="hero-pill opacity-0 border border-border bg-surface px-4 py-2 rounded-[2px] shadow-sm">
              <span className="font-mono text-xs text-ink-muted">Experience</span>{" "}
              <span className="font-mono text-xs font-bold text-gold">54 Live Sessions</span>
            </div>
            <div className="hero-pill opacity-0 border border-border bg-surface px-4 py-2 rounded-[2px] shadow-sm">
              <span className="font-mono text-xs text-ink-muted">Save</span>{" "}
              <span className="font-mono text-xs font-bold text-gold">
                {formatPrice(PRICING_DETAILS.savings)} Off
              </span>
            </div>
          </div>
        </div>

        {/* Right Interactive Column (Indemnity Redline Board) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative select-none">
          <div className="w-full max-w-[420px] border border-border-dark bg-surface shadow-md p-6 flex flex-col justify-between relative rounded-[2px] before:absolute before:-top-3 before:-left-3 before:w-6 before:h-6 before:border-t-2 before:border-l-2 before:border-gold after:absolute after:-bottom-3 after:-right-3 after:w-6 after:h-6 after:border-b-2 after:border-r-2 after:border-gold">
            
            {/* Header: Selectable Draft Tabs */}
            <div className="flex border-b border-border-custom pb-4 mb-6 gap-2 w-full justify-between overflow-x-auto no-scrollbar">
              {(["buyer", "vendor", "balanced"] as DraftType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => handleDraftChange(type)}
                  className={`font-mono text-[9px] uppercase tracking-wider px-2.5 py-1 border rounded-[2px] transition-all cursor-pointer whitespace-nowrap ${
                    activeDraft === type
                      ? "bg-navy text-white border-navy font-bold"
                      : "bg-bg text-ink-muted border-border hover:border-gold hover:text-gold"
                  }`}
                >
                  {type === "buyer" ? "Buyer-Favored" : type === "vendor" ? "Vendor-Favored" : "Balanced"}
                </button>
              ))}
            </div>

            {/* Document Body Area */}
            <div className="flex flex-col gap-4 min-h-[160px] w-full">
              <span className="font-mono text-[10px] text-gold font-bold uppercase tracking-wider block">
                SECTION 8.2: INDEMNIFICATION
              </span>
              <p
                ref={textContainerRef}
                className="font-sans text-xs md:text-sm text-ink leading-relaxed transition-all duration-300"
              >
                {DRAFTS[activeDraft].text}
              </p>
            </div>

            {/* Bottom Analysis Indicator */}
            <div className="border-t border-border-custom pt-4 mt-6 w-full flex flex-col gap-2">
              <span className="font-mono text-[9px] text-gold font-bold uppercase tracking-wider block">
                REDLINE RISK ASSESSMENT
              </span>
              <p className="font-sans text-[11px] text-ink-muted leading-relaxed italic">
                {DRAFTS[activeDraft].note}
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* Decorative vertical lines and layout features typical of editorial designs */}
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-border/20 -z-10" />
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-border/20 -z-10" />
    </section>
  );
}
