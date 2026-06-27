"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useCounter(targetValue: number, duration: number = 1.5, suffix: string = "") {
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    // Respect reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (elementRef.current) {
        elementRef.current.innerText = targetValue.toLocaleString("en-IN") + suffix;
      }
      return;
    }

    const element = elementRef.current;
    if (!element) return;

    gsap.registerPlugin(ScrollTrigger);

    const obj = { val: 0 };

    const t = gsap.to(obj, {
      val: targetValue,
      duration,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 90%",
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        if (element) {
          element.innerText = Math.floor(obj.val).toLocaleString("en-IN") + suffix;
        }
      },
    });

    return () => {
      t.kill();
      if (t.scrollTrigger) {
        t.scrollTrigger.kill();
      }
    };
  }, [targetValue, duration, suffix]);

  return elementRef;
}
