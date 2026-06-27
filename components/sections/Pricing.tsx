"use client";

import { useState } from "react";
import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import Divider from "../ui/Divider";
import Badge from "../ui/Badge";
import { PRICING_DETAILS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { Check, ShieldCheck, Lock, CreditCard } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

type PaymentPlan = "full" | "emi";

export default function Pricing() {
  const revealRef = useReveal();
  const [plan, setPlan] = useState<PaymentPlan>("full");

  return (
    <section
      ref={revealRef}
      className="py-section bg-bg border-b border-border-custom relative overflow-hidden"
      id="pricing"
    >
      <Container className="flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center max-w-3xl mb-10">
          <SectionLabel>Tuition &amp; Fees</SectionLabel>
          <SectionTitle>Clear, upfront pricing.</SectionTitle>
          <p className="font-sans text-base text-ink-muted leading-relaxed mt-4">
            Invest in practical legal craftsmanship. No hidden fees or recurring subscriptions.
          </p>
        </div>

        {/* Pricing Toggle Switch */}
        <div className="flex bg-surface border border-border-custom p-1 rounded-[2px] mb-8 gap-1">
          <button
            onClick={() => setPlan("full")}
            className={`font-mono text-[10px] md:text-xs uppercase tracking-wider px-4 py-2 rounded-[2px] transition-all cursor-pointer ${
              plan === "full"
                ? "bg-navy text-white font-bold"
                : "bg-transparent text-ink-muted hover:text-gold"
            }`}
          >
            Pay in Full
          </button>
          <button
            onClick={() => setPlan("emi")}
            className={`font-mono text-[10px] md:text-xs uppercase tracking-wider px-4 py-2 rounded-[2px] transition-all cursor-pointer ${
              plan === "emi"
                ? "bg-navy text-white font-bold"
                : "bg-transparent text-ink-muted hover:text-gold"
            }`}
          >
            Installments (EMI)
          </button>
        </div>

        {/* Centered Luxury Pricing Card (max-width: 480px) */}
        <div className="w-full max-w-[480px] border border-border-dark bg-surface shadow-xl relative rounded-[2px] overflow-hidden group">
          {/* Gold Accent Strip at very top */}
          <div className="h-1.5 w-full bg-gold" />

          {/* Popularity Ribbon */}
          <div className="absolute top-4 right-4">
            <Badge variant="tint">Cohort 2026</Badge>
          </div>

          <div className="p-8 md:p-10">
            {/* Price Header */}
            <div className="flex flex-col items-start gap-1">
              {plan === "full" ? (
                <>
                  <span className="font-mono text-xs text-ink-muted line-through">
                    {formatPrice(PRICING_DETAILS.originalPrice)}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-serif text-4xl md:text-5xl font-bold text-navy transition-all duration-300">
                      {formatPrice(PRICING_DETAILS.currentPrice)}
                    </span>
                    <span className="font-sans text-xs text-ink-muted">One-time payment</span>
                  </div>
                  <Badge variant="gold" className="mt-3">
                    Save {formatPrice(PRICING_DETAILS.savings)} (40% off)
                  </Badge>
                </>
              ) : (
                <>
                  <span className="font-mono text-xs text-ink/80 font-medium">
                    Total payment: {formatPrice(16194)}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-serif text-4xl md:text-5xl font-bold text-navy transition-all duration-300">
                      {formatPrice(2699)}
                    </span>
                    <span className="font-sans text-xs text-ink/80 font-medium">/ month for 6 months</span>
                  </div>
                  <Badge variant="tint" className="mt-3 text-gold border-gold/30">
                    Interest-Free Installments
                  </Badge>
                </>
              )}
            </div>

            <Divider className="my-8" />

            {/* Feature List */}
            <div className="flex flex-col gap-4 mb-8">
              <span className="font-mono text-[10px] font-bold text-ink uppercase tracking-wider block mb-2">
                Curriculum Access &bull; Assets Included
              </span>
              <ul className="flex flex-col gap-3 font-sans text-sm text-ink-muted">
                {PRICING_DETAILS.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary Action Button */}
            <Button variant="primary" size="lg" className="w-full mb-6" pulse>
              Secure Your Seat
            </Button>

            {/* Refund terms */}
            <p className="font-sans text-[11px] text-ink-muted text-center leading-relaxed mb-6">
              30-day money-back guarantee &bull; No questions asked
            </p>

            {/* Trust symbols */}
            <div className="border-t border-border-custom pt-6 flex justify-around items-center text-ink-muted text-[10px] font-mono">
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-gold" />
                <span>SSL Encrypted</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                <span>Verified Brand</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-gold" />
                <span>EMI Options</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
