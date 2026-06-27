"use client";

import Image from "next/image";
import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import { FACULTY } from "@/lib/constants";
import { useReveal } from "@/hooks/useReveal";

export default function Faculty() {
  const revealRef = useReveal();

  return (
    <section
      ref={revealRef}
      className="py-section bg-surface border-b border-border-custom relative overflow-hidden"
      id="faculty"
    >
      <Container>
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-8">
            <SectionLabel>Expert Guidance</SectionLabel>
            <SectionTitle>Learn from corporate counsel.</SectionTitle>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end">
            <p className="font-sans text-base text-ink-muted leading-relaxed max-w-[36ch]">
              We do not hire academic lecturers. You will learn directly from corporate law partners and active legal practitioners who draft contracts daily.
            </p>
          </div>
        </div>

        {/* 2-Column Grid (Desktop) / 1-Column (Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 max-w-5xl mx-auto">
          {FACULTY.map((member, index) => (
            <div key={index} className="flex flex-col items-start gap-6 group">
              {/* Photo: 1:1 aspect ratio, barely rounded (rounded-[2px]) */}
              <div className="relative w-full aspect-square bg-bg border border-border-custom overflow-hidden rounded-[2px] shadow-sm">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  priority={index === 0}
                />
              </div>

              {/* Bio Details */}
              <div className="flex flex-col items-start w-full">
                {/* Credentials */}
                <span className="font-mono text-[10px] font-semibold text-gold tracking-widest uppercase block mb-1">
                  {member.credential}
                </span>

                {/* Name */}
                <h3 className="text-serif text-2xl font-semibold text-navy mb-1 group-hover:text-gold transition-colors duration-200">
                  {member.name}
                </h3>

                {/* Role & Experience */}
                <span className="font-sans text-xs text-ink-muted font-medium mb-4 block">
                  {member.role} &bull; <span className="font-mono">{member.experience}</span>
                </span>

                {/* Bio Line-limit (max 2 lines) */}
                <p className="font-sans text-sm md:text-base text-ink-muted leading-relaxed line-clamp-2">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
