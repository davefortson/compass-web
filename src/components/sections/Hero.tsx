"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Shield, Rocket } from "lucide-react";
import { Button } from "../ui/Button";
import { SectionLabel } from "../ui/SectionLabel";

/* ── Static 3-step flow visual ── */
const FLOW_STEPS = [
  {
    icon: Layers,
    label: "Organize",
    description: "Connect your data sources into a structured impact library",
    color: "#79C6AA",
  },
  {
    icon: Shield,
    label: "Verify",
    description: "Structure outcomes around open standards with opt-in ledger anchoring",
    color: "#4FB573",
  },
  {
    icon: Rocket,
    label: "Activate",
    description: "AI-powered dashboards, reports, and narratives built for your team",
    color: "#C4DAB5",
  },
];

function HeroFlowVisual({ isInView }: { isInView: boolean }) {
  return (
    <div
      className="w-full rounded-[4px] p-5 relative overflow-hidden"
      style={{
        background: "#2a2a2a",
        border: "1px solid rgba(79,181,115,0.2)",
      }}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#4FB573]" />
          <span className="font-mono text-[11px] text-white/80 font-semibold">
            compass
          </span>
        </div>
        <span className="font-mono text-[9px] text-[#4FB573] uppercase tracking-wider">
          Scattered data &rarr; Activated intelligence
        </span>
      </div>

      {/* 3-step flow */}
      <div className="space-y-4">
        {FLOW_STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -16 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
              transition={{ duration: 0.45, delay: 0.8 + i * 0.2 }}
              className="flex items-start gap-3"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style={{
                  background: `${step.color}15`,
                  border: `1px solid ${step.color}40`,
                }}
              >
                <Icon size={18} style={{ color: step.color }} strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: step.color }}
                  >
                    {step.label}
                  </span>
                  <span className="font-mono text-[9px] text-[#848484]">
                    Step {i + 1}
                  </span>
                </div>
                <p className="font-body text-[12px] text-white/60 mt-1 leading-relaxed">
                  {step.description}
                </p>
              </div>
              {/* Status indicator */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.3, delay: 1.0 + i * 0.2 }}
                className="shrink-0 mt-1"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="7" fill={step.color} fillOpacity={0.2} />
                  <circle cx="7" cy="7" r="3" fill={step.color} />
                </svg>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Connecting lines between steps */}
      <div className="absolute left-[39px] top-[88px] w-px h-[52px] bg-gradient-to-b from-[#79C6AA]/40 to-[#4FB573]/40" />
      <div className="absolute left-[39px] top-[156px] w-px h-[52px] bg-gradient-to-b from-[#4FB573]/40 to-[#C4DAB5]/40" />

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4, delay: 1.6 }}
        className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between"
      >
        <span className="font-mono text-[9px] text-[#848484]">
          One engagement. Purpose-built.
        </span>
        <div className="flex gap-1">
          {FLOW_STEPS.map((step, i) => (
            <div
              key={i}
              className="h-1 w-6 rounded-full"
              style={{ background: step.color }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════ */

const headlineLines = [
  "Your impact data is rich.",
  "Your stakeholders need proof.",
  "Your team needs to move fast.",
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="topo-bg min-h-screen relative overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 min-h-screen flex items-center"
      >
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 w-full py-24 lg:py-0">
          {/* ── Left Column (60%) ── */}
          <div className="lg:col-span-3 flex flex-col justify-center">
            {/* ── Eyebrow ── */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-body text-base tracking-wide"
              style={{ color: "#79C6AA" }}
            >
              Built for teams that run on impact data
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-3"
            >
              <SectionLabel light>IMPACT INTELLIGENCE PLATFORM</SectionLabel>
            </motion.div>

            {/* ── Headline — 3 lines ── */}
            <h1
              className="mt-4 font-heading font-[900] text-4xl sm:text-5xl lg:text-[50px] text-white"
              style={{
                lineHeight: "130%",
                fontFamily: "var(--font-heading)",
              }}
            >
              {headlineLines.map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.3 + i * 0.15,
                    ease: "easeOut" as const,
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            {/* ── Subhead ── */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="mt-6 text-lg max-w-xl leading-relaxed"
              style={{
                color: "#C4DAB5",
                fontFamily: "var(--font-body)",
                fontWeight: 400,
              }}
            >
              Compass builds bespoke intelligence tools for organizations
              working at the frontier of ecological and social impact &mdash;
              so you can organize your data, verify your outcomes, and tell the
              story that moves capital.
            </motion.p>

            {/* ── CTAs ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              className="mt-10 flex flex-row flex-wrap gap-4"
            >
              <Button variant="primary" href="#lead-capture">
                SEE WHAT WE&apos;D BUILD FOR YOU
              </Button>
              <Button variant="ghost" href="#how-it-works">
                WATCH HOW IT WORKS
              </Button>
            </motion.div>
          </div>

          {/* ── Right Column (40%) — Static 3-step flow ── */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="w-full"
            >
              <HeroFlowVisual isInView={isInView} />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
