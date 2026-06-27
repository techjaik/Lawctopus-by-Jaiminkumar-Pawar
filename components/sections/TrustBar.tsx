import Container from "../ui/Container";
import AnimatedCounter from "../ui/AnimatedCounter";
import { STATS } from "@/lib/constants";

export default function TrustBar() {
  return (
    <section className="bg-surface border-y border-border-custom relative z-10 py-10 md:py-16">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {STATS.map((stat, index) => (
            <div
              key={index}
              className="border border-border-custom bg-bg/30 p-6 md:p-8 flex flex-col justify-between rounded-[2px] transition-all duration-300 hover:border-gold hover:translate-y-[-2px] group"
            >
              {/* Stat Number */}
              <div className="text-gold font-mono text-3xl md:text-4xl lg:text-5xl font-bold mb-3 select-none flex items-baseline">
                {stat.number !== undefined ? (
                  <AnimatedCounter
                    value={stat.number}
                    suffix={stat.suffix}
                    duration={1.8}
                  />
                ) : (
                  <span className="font-sans font-medium text-4xl md:text-5xl text-gold">
                    {stat.value}
                  </span>
                )}
              </div>

              {/* Stat Label */}
              <span className="font-sans text-xs md:text-sm text-ink-muted group-hover:text-ink transition-colors duration-200 uppercase tracking-wider font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
