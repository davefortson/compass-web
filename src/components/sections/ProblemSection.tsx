"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AlertTriangle, ShoppingCart, Globe, Building2, HeartHandshake } from "lucide-react";
import { SectionLabel } from "../ui/SectionLabel";
import { Card } from "../ui/Card";

const CARDS = [
  {
    icon: AlertTriangle,
    title: "Impact Investors & Fund Managers",
    body: "Evaluating a project\u2019s real impact takes months. Data lives in PDFs, spreadsheets, and email chains. Without a structured, verified source of truth, diligence cycles drag and conviction comes late \u2014 or not at all.",
  },
  {
    icon: Globe,
    title: "Conservation Organizations & NGOs",
    body: "Field monitoring generates rich data. But turning that monitoring output into verifiable, fundable evidence is slow and expensive. The organizations doing the best work often can\u2019t tell the clearest story.",
  },
  {
    icon: Building2,
    title: "Municipal & Government Sustainability Offices",
    body: "Climate action commitments span dozens of programs \u2014 renewable energy, water, transportation, emissions. Data is scattered across departments and systems. Reporting to councils, regulators, and the public from a single source of truth feels impossible.",
  },
  {
    icon: HeartHandshake,
    title: "Food Systems & Grant-Making Organizations",
    body: "Grant cycles, project registries, and outcome reporting run on disconnected tools. Allocating funds, reviewing applications, and tracking whether interventions are working requires manual effort that doesn\u2019t scale.",
  },
  {
    icon: ShoppingCart,
    title: "Brands & Supply Chains",
    body: "Sustainability commitments require traceable evidence across suppliers and landscapes. Without structured data and verifiable outcomes, reporting is slow, inconsistent, and legally exposed.",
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

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const cardsInView = useInView(cardsRef, { once: true, margin: "-80px" });

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="bg-brand-surface pt-16 pb-[120px]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
        >
          <SectionLabel>THE CHALLENGE</SectionLabel>

          <h2 className="font-heading font-black text-[42px] text-brand-dark leading-tight mt-4">
            The problem every impact organization faces
          </h2>
        </motion.div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
        >
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                custom={i}
                initial="hidden"
                animate={cardsInView ? "visible" : "hidden"}
                variants={cardVariants}
              >
                <Card accentBorder className="h-full">
                  <div className="mb-4">
                    <Icon
                      size={28}
                      className="text-brand-green"
                      strokeWidth={2}
                    />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">
                    {card.title}
                  </h3>
                  <p
                    className="text-brand-muted text-[15px] leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {card.body}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={cardsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" as const }}
          className="mt-20 text-center"
        >
          <p
            className="text-lg text-brand-muted max-w-[640px] mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Compass solves this &mdash; with a single platform that makes impact data
            legible, traceable, and deployable. From scattered data to activated
            intelligence.
          </p>

          <a
            href="#how-it-works"
            className="inline-block mt-8 font-heading font-bold uppercase text-sm tracking-wider text-brand-green hover:opacity-80 transition-opacity duration-200"
          >
            EXPLORE THE PLATFORM &darr;
          </a>
        </motion.div>
      </div>
    </section>
  );
}
