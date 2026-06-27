"use client";

import { useState, useEffect } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { isScrolled } = useScrollProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const NAV_LINKS = [
    { label: "Why Lawctopus", href: "#why-course" },
    { label: "Curriculum", href: "#journey" },
    { label: "Skills", href: "#syllabus" },
    { label: "Faculty", href: "#faculty" },
    { label: "AI Prism", href: "#ai-section" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ] as const;

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const sections = ["why-course", "journey", "syllabus", "faculty", "ai-section", "pricing", "faq"];
    
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-30% 0px -50% 0px", // High precision viewport trigger zone
        }
      );

      observer.observe(el);
      return { el, observer };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-300",
          isScrolled
            ? "bg-surface/90 border-b border-border-custom backdrop-blur-md py-4"
            : "bg-transparent py-6"
        )}
      >
        <Container className="flex items-center justify-between">
          {/* Logo Mark */}
          <a
            href="#"
            className="text-serif text-xl md:text-2xl font-bold tracking-tight text-ink hover:text-gold transition-colors select-none"
          >
            Lawctopus<span className="text-gold">.</span>
          </a>

          {/* Desktop Nav Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "font-sans text-xs font-semibold tracking-wider uppercase transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-gold after:transition-all after:duration-300",
                    isActive 
                      ? "text-gold after:w-full" 
                      : "text-ink/80 hover:text-gold after:w-0 hover:after:w-full"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a href="#pricing">
              <Button variant="primary" size="sm" pulse>
                Enroll Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden text-ink hover:text-gold p-1 focus:outline-none cursor-pointer"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </Container>
      </header>

      {/* Mobile Navigation Full-screen Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-bg z-40 lg:hidden flex flex-col justify-center items-center transition-all duration-500 ease-in-out px-6",
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-8"
        )}
      >
        <nav className="flex flex-col items-center gap-6 mb-8 w-full text-center">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={handleLinkClick}
                className={cn(
                  "text-serif text-2xl md:text-3xl font-medium transition-colors py-2 block w-full border-b border-border/20 last:border-b-0",
                  isActive ? "text-gold font-bold" : "text-ink hover:text-gold"
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
        <a href="#pricing" onClick={handleLinkClick} className="w-full max-w-[280px]">
          <Button variant="primary" size="lg" className="w-full">
            Enroll Now
          </Button>
        </a>
      </div>
    </>
  );
}
