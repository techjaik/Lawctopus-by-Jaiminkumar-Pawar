"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CourseMonth } from "@/types";

interface TimelineProps {
  items: readonly CourseMonth[];
}

export default function Timeline({ items }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const lineProgressRef = useRef<HTMLDivElement>(null);
  const verticalLineProgressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReducedMotion) return;

    let resizeObserver: ResizeObserver | null = null;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // DESKTOP HORIZONTAL TIMELINE PIN & SCRUB
      mm.add("(min-width: 769px)", () => {
        const scrollSection = scrollSectionRef.current;
        const container = containerRef.current;
        if (!scrollSection || !container) return;

        // Calculate total scroll width precisely
        const getScrollWidth = () => scrollSection.scrollWidth - window.innerWidth;

        const pinTimeline = gsap.to(scrollSection, {
          x: () => -getScrollWidth(),
          ease: "none",
          scrollTrigger: {
            trigger: container,
            pin: true,
            scrub: 0.5,
            start: "top top",
            end: () => `+=${getScrollWidth() + 400}`, // added extra scroll distance for smooth stop
            invalidateOnRefresh: true,
          },
        });

        // Animate the horizontal line drawing
        gsap.fromTo(
          lineProgressRef.current,
          { width: "0%" },
          {
            width: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: () => `+=${getScrollWidth() + 400}`,
              scrub: 0.5,
            },
          }
        );

        // Staggered node activation fill
        items.forEach((_, index) => {
          gsap.fromTo(
            `.node-dot-${index}`,
            { backgroundColor: "#FAF8F4", borderColor: "#C8C0B0" },
            {
              backgroundColor: "#C18A2D",
              borderColor: "#C18A2D",
              ease: "none",
              scrollTrigger: {
                trigger: `.node-item-${index}`,
                containerAnimation: pinTimeline,
                start: "left 60%",
                end: "left 40%",
                scrub: true,
              },
            }
          );

          // Content reveal on active node
          gsap.fromTo(
            `.node-content-${index}`,
            { opacity: 0.2, y: 15 },
            {
              opacity: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: `.node-item-${index}`,
                containerAnimation: pinTimeline,
                start: "left 70%",
                end: "left 50%",
                scrub: true,
              },
            }
          );
        });

        // Use ResizeObserver to auto-refresh ScrollTrigger on layout changes
        resizeObserver = new ResizeObserver(() => {
          ScrollTrigger.refresh();
        });
        resizeObserver.observe(scrollSection);
      });

      // MOBILE VERTICAL TIMELINE
      mm.add("(max-width: 768px)", () => {
        const container = containerRef.current;
        if (!container) return;

        // Animate the vertical line drawing
        gsap.fromTo(
          verticalLineProgressRef.current,
          { height: "0%" },
          {
            height: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: ".mobile-timeline-wrapper",
              start: "top 70%",
              end: "bottom 70%",
              scrub: 0.5,
            },
          }
        );

        // Animate nodes and text as they enter viewport
        items.forEach((_, index) => {
          gsap.fromTo(
            `.mobile-node-dot-${index}`,
            { backgroundColor: "#FAF8F4", borderColor: "#C8C0B0" },
            {
              backgroundColor: "#C18A2D",
              borderColor: "#C18A2D",
              ease: "none",
              scrollTrigger: {
                trigger: `.mobile-node-item-${index}`,
                start: "top 75%",
                end: "top 60%",
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            `.mobile-node-content-${index}`,
            { opacity: 0.3, x: 20 },
            {
              opacity: 1,
              x: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: `.mobile-node-item-${index}`,
                start: "top 75%",
                end: "top 60%",
                scrub: true,
              },
            }
          );
        });
      });
    });

    return () => {
      ctx.revert();
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [items]);

  return (
    <div ref={containerRef} className="w-full relative overflow-hidden">
      {/* DESKTOP TIMELINE */}
      <div className="hidden md:block">
        <div 
          ref={scrollSectionRef} 
          className="flex items-center min-h-screen px-[calc(50vw-180px)] py-16 w-fit whitespace-nowrap relative"
        >
          {/* Timeline track line - exact coordinates relative to node centers */}
          <div className="absolute top-[48%] left-[50vw] right-[50vw] h-[2px] bg-border-dark -z-10">
            <div ref={lineProgressRef} className="h-full bg-gold w-0" />
          </div>

          {/* Items wrap */}
          <div className="flex gap-32 items-center">
            {items.map((item, index) => (
              <div
                key={index}
                className={`node-item-${index} w-[360px] inline-block shrink-0 relative`}
              >
                {/* Visual Node Pin */}
                <div className="flex justify-center mb-8 relative">
                  <div
                    className={`node-dot-${index} w-8 h-8 rounded-full border-2 border-border-dark bg-bg flex items-center justify-center font-mono text-xs font-bold text-ink transition-colors duration-200 z-10`}
                  >
                    {index + 1}
                  </div>
                </div>

                {/* Node Content */}
                <div className={`node-content-${index} border border-border-custom bg-surface p-6 rounded-[2px] shadow-sm select-none`}>
                  <span className="font-mono text-xs font-semibold text-gold tracking-widest uppercase block mb-1">
                    {item.month}
                  </span>
                  <h3 className="text-serif text-xl font-medium text-ink mb-3 whitespace-normal">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-ink-muted leading-relaxed mb-4 whitespace-normal">
                    {item.focus}
                  </p>
                  <div className="border-t border-border-custom pt-3 mt-3">
                    <span className="font-mono text-[10px] font-bold text-ink uppercase tracking-wider block mb-1">
                      Deliverable Asset
                    </span>
                    <span className="font-sans text-xs font-semibold text-gold whitespace-normal block">
                      {item.output}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MOBILE TIMELINE */}
      <div className="md:hidden px-4 py-8 mobile-timeline-wrapper relative">
        {/* Timeline Line */}
        <div className="absolute left-[36px] top-4 bottom-4 w-[2px] bg-border-dark -z-10">
          <div ref={verticalLineProgressRef} className="w-full bg-gold h-0" />
        </div>

        <div className="flex flex-col gap-12">
          {items.map((item, index) => (
            <div
              key={index}
              className={`mobile-node-item-${index} flex gap-6 items-start relative`}
            >
              {/* Dot */}
              <div
                className={`mobile-node-dot-${index} w-10 h-10 shrink-0 rounded-full border-2 border-border-dark bg-bg flex items-center justify-center font-mono text-sm font-bold text-ink z-10`}
              >
                {index + 1}
              </div>

              {/* Card */}
              <div className={`mobile-node-content-${index} border border-border-custom bg-surface p-5 rounded-[2px] shadow-sm flex-1`}>
                <span className="font-mono text-[10px] font-semibold text-gold tracking-widest uppercase block mb-1">
                  {item.month}
                </span>
                <h3 className="text-serif text-lg font-medium text-ink mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-ink-muted leading-relaxed mb-3">
                  {item.focus}
                </p>
                <div className="border-t border-border-custom pt-2 mt-2">
                  <span className="font-mono text-[9px] text-gold font-bold uppercase tracking-wider block">
                    Deliverable
                  </span>
                  <span className="font-sans text-xs font-semibold text-gold block mt-0.5">
                    {item.output}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
