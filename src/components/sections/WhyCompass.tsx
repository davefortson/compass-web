"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Eye, ShieldCheck, Plug } from "lucide-react";
import { SectionLabel } from "../ui/SectionLabel";
import { Card } from "../ui/Card";

const DIFFERENTIATORS = [
  {
    icon: Globe,
    title: "We show up knowing your world",
    body: "Regen has spent seven years building ecological data infrastructure \u2014 methodologies, data schemas, ledger architecture, and domain expertise across carbon, biodiversity, soil, water, and social outcomes. That knowledge is embedded in every prototype we build. We\u2019re not a generic AI tool learning your domain from scratch.",
  },
  {
    icon: Eye,
    title: "You see a working prototype before you commit",
    body: "Our engagement starts with a complimentary prototype tailored to your data structure, your team\u2019s workflow, and your impact goals. Most organizations have their first clarity moment in a 30-minute walkthrough \u2014 before any contract is signed.",
  },
  {
    icon: ShieldCheck,
    title: "Verifiable by design, not by integration",
    body: "Every impact claim can be anchored to the Regen Ledger \u2014 an immutable record that auditors, investors, and regulators can independently verify. This isn\u2019t a third-party plugin; it\u2019s native to Compass. And it\u2019s opt-in: if you don\u2019t need audit-grade traceability yet, everything still works.",
  },
  {
    icon: Plug,
    title: "Your infrastructure, not ours",
    body: "Compass connects to your existing databases, MRV platforms, and registries. You own your data outright \u2014 export, migrate, or connect to your own systems at any time. No vendor lock-in, no data hostage.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.15,
      ease: "easeOut" as const,
    },
  }),
};

export default function WhyCompass() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const cardsInView = useInView(cardsRef, { once: true, margin: "-80px" });

  return (
    <section id="why-compass" ref={sectionRef} className="bg-white py-[100px]">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center"
        >
          <SectionLabel>OUR APPROACH</SectionLabel>
          <h2 className="font-heading font-black text-[42px] text-brand-dark leading-tight mt-4">
            Why Compass is different
          </h2>
        </motion.div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16"
        >
          {DIFFERENTIATORS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                animate={cardsInView ? "visible" : "hidden"}
                variants={cardVariants}
              >
                <Card accentBorder className="h-full">
                  <div className="mb-4">
                    <Icon
                      size={32}
                      className="text-brand-green"
                      strokeWidth={2}
                    />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                    {item.title}
                  </h3>
                  <p
                    className="text-brand-muted text-[15px] leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {item.body}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
