"use client";

import { useState, useEffect } from "react";
import Container from "../ui/Container";
import Divider from "../ui/Divider";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-dark-bg text-ink-muted py-16 md:py-24 dark-bg relative overflow-hidden">
      <Container>
        {/* Asymmetric 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Column 1: Brand & Statement (Weight: 5/12) */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <span className="text-serif text-2xl font-bold tracking-tight text-white select-none">
              Lawctopus<span className="text-gold">.</span>
            </span>
            <p className="font-sans text-sm leading-relaxed text-gray-400 max-w-[36ch]">
              Educating India&apos;s legal ecosystem with editorial precision. Our premium 6-month drafting program is structured to prepare law students and practitioners for high-stakes corporate legal transactions.
            </p>
          </div>

          {/* Column 2: Navigation Links (Weight: 3/12) */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
              Program Details
            </span>
            <ul className="flex flex-col gap-2 font-sans text-sm">
              <li>
                <a href="#why-course" className="hover:text-gold text-gray-400 transition-colors">
                  Why Lawctopus
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-gold text-gray-400 transition-colors">
                  6-Month Curriculum
                </a>
              </li>
              <li>
                <a href="#syllabus" className="hover:text-gold text-gray-400 transition-colors">
                  Contracts Covered
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-gold text-gray-400 transition-colors">
                  Tuition &amp; Fees
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Support (Weight: 4/12) */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
              Legal &amp; Policy
            </span>
            <ul className="flex flex-col gap-2 font-sans text-sm">
              <li>
                <a href="#faq" className="hover:text-gold text-gray-400 transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <span className="text-gray-400">Support: courses@lawctopus.com</span>
              </li>
              <li>
                <span className="text-gray-400">Terms of Service &bull; Privacy Policy</span>
              </li>
              <li>
                <span className="text-gray-400">30-Day Refund Policy &bull; Certifications</span>
              </li>
            </ul>
          </div>
        </div>

        <Divider dark className="my-12 md:my-16" />

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-sans text-gray-400">
          <div className="text-gray-400">
            &copy; {currentYear} Lawctopus (Legal education brand of Lawctopus Online). All rights reserved.
          </div>
          <div className="font-mono tracking-wider uppercase text-[10px] text-gray-400">
            Cormorant Garamond &times; Manrope &times; IBM Plex Mono
          </div>
        </div>
      </Container>
    </footer>
  );
}
