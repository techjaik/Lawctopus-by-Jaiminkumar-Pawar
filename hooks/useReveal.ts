"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASING, DURATION } from "../lib/animations";

interface RevealOptions {
  y?: number;
  x?: number;
  scale?: number;
  opacity?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  trigger?: string | HTMLElement;
}

export function useReveal(options: RevealOptions = {}) {
  const elementRef = useRef<any>(null);

  // Destructure primitives to avoid reference changes in useEffect dependency array
  const {
    y = 30,
    x = 0,
    scale = 1,
    opacity = 0,
    duration = DURATION.normal,
    delay = 0,
    stagger = 0,
    start = "top 85%",
    trigger,
  } = options;

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    // Respect reduced motion settings
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const element = elementRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      // Set initial values
      gsap.set(element, {
        opacity,
        y: y,
        x: x,
        scale: scale,
      });

      // Animate to target
      gsap.to(element, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration,
        delay,
        stagger,
        ease: EASING.smooth,
        scrollTrigger: {
          trigger: trigger || element,
          start,
          toggleActions: "play none none none",
        },
      });
    });

    return () => {
      ctx.revert();
    };
  }, [y, x, scale, opacity, duration, delay, stagger, start, trigger]);

  return elementRef;
}
