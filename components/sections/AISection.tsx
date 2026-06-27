"use client";

import { useState, useEffect, useRef } from "react";
import Container from "../ui/Container";
import SectionLabel from "../ui/SectionLabel";
import SectionTitle from "../ui/SectionTitle";
import Badge from "../ui/Badge";
import { AI_FEATURES } from "@/lib/constants";
import { useReveal } from "@/hooks/useReveal";
import { Cpu, Terminal, Shield, BookOpen, Play, RefreshCw } from "lucide-react";

export default function AISection() {
  const revealRef = useReveal();
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [terminalStep, setTerminalStep] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const ICONS = [Cpu, Terminal, BookOpen, Shield];

  const LOG_STEPS = [
    "Establishing handshake with Prism API Gateway...",
    "POST /v1/analyze_clause - Payload: { clause_type: 'Liability' }",
    "Running tokenized compliance scanner on input string...",
    "⚠ WARNING: Unilateral limitation of liability found in Paragraph 4.",
    "✔ ANALYSIS COMPLETE: Proposing bilateral cap balancing risk...",
    "Redraft: 'Each party's aggregate liability shall be limited to fees paid...'",
    "Output risk matrix minimized from High (84%) to Balanced (18%)."
  ];

  const startTerminalSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setTerminalLogs([]);
    setTerminalStep(0);
  };

  useEffect(() => {
    if (isRunning && terminalStep < LOG_STEPS.length) {
      intervalRef.current = setTimeout(() => {
        setTerminalLogs((prev) => [...prev, LOG_STEPS[terminalStep]]);
        setTerminalStep((prev) => prev + 1);
      }, 900);
    } else if (terminalStep === LOG_STEPS.length) {
      setIsRunning(false);
    }

    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [isRunning, terminalStep]);

  return (
    <section
      ref={revealRef}
      className="py-section dark-bg text-white border-b border-dark-border relative overflow-hidden"
      id="ai-section"
    >
      <Container>
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-8">
            <SectionLabel dark>Powered by AI</SectionLabel>
            <SectionTitle dark>Learn drafting in the age of AI.</SectionTitle>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end">
            <p className="font-sans text-sm md:text-base text-gray-400 leading-relaxed max-w-[36ch]">
              Automating templates is simple. Understanding when and how to deploy artificial intelligence without compromising professional liability is mastery.
            </p>
          </div>
        </div>

        {/* 4-Column Feature Grid (Product-style documentation) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AI_FEATURES.map((feature, index) => {
            const Icon = ICONS[index];

            return (
              <div
                key={index}
                className="border border-dark-border bg-dark-surface p-6 flex flex-col justify-between rounded-[2px] transition-all duration-300 hover:border-gold hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)] group"
              >
                <div>
                  {/* Top Bar with Icon & Step */}
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-8 h-8 rounded-[2px] bg-dark-bg border border-dark-border flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                      <Icon className="w-4 h-4 stroke-[1.5]" />
                    </div>
                    <span className="font-mono text-[10px] text-gray-400">MOD-0{index + 1}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-sans text-base font-semibold text-white mb-2 tracking-wide group-hover:text-gold transition-colors duration-200">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs md:text-sm text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Status */}
                <div className="border-t border-dark-border pt-4 mt-6 flex justify-between items-center">
                  <span className="font-mono text-[9px] text-gray-400 uppercase">PRISM ENGINE</span>
                  <Badge variant="dark" className="text-gold border-gold/30">
                    INCLUDED
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>

        {/* Documentation code mock bottom banner — Upgraded to Interactive API Simulator */}
        <div className="mt-16 border border-dark-border bg-dark-surface/60 rounded-[2px] overflow-hidden flex flex-col">
          {/* Terminal Title Bar */}
          <div className="bg-dark-bg border-b border-dark-border px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="font-mono text-xs text-gray-200">Prism AI Engine Console &bull; Active</span>
            </div>
            
            <button
              onClick={startTerminalSimulation}
              disabled={isRunning}
              className={`font-mono text-[10px] uppercase tracking-wider flex items-center gap-2 px-3 py-1.5 border rounded-[2px] cursor-pointer transition-all ${
                isRunning 
                  ? "bg-dark-border text-gray-500 border-dark-border cursor-not-allowed" 
                  : "bg-gold text-navy border-gold hover:bg-gold-light hover:border-gold-light font-bold"
              }`}
            >
              {isRunning ? (
                <>
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  Running...
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-navy" />
                  Run Console Demo
                </>
              )}
            </button>
          </div>

          {/* Terminal Console Output area */}
          <div className="p-6 md:p-8 font-mono text-[11px] md:text-xs text-gray-300 min-h-[180px] bg-dark-surface/30 flex flex-col gap-2.5 select-text overflow-y-auto">
            {terminalLogs.length === 0 ? (
              <div className="text-gray-500 italic">
                // Click &quot;Run Console Demo&quot; to test the Prism AI API schema scanner on a draft clause...
              </div>
            ) : (
              terminalLogs.map((log, lIdx) => {
                let colorClass = "text-gray-300";
                if (log.startsWith("✔")) colorClass = "text-emerald-400 font-semibold";
                if (log.startsWith("⚠")) colorClass = "text-amber-400 font-semibold";
                if (log.startsWith("Redraft:")) colorClass = "text-gold";

                return (
                  <div key={lIdx} className={colorClass}>
                    {log.startsWith("✔") || log.startsWith("⚠") || log.startsWith("Redraft:") ? "" : "> "}
                    {log}
                  </div>
                );
              })
            )}

            {isRunning && (
              <div className="text-gold font-bold animate-pulse">
                &gt; Analyzing...
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
