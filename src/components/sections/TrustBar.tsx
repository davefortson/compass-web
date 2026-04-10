"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      ref={ref}
      className="bg-white border-t border-b border-brand-border py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.6, ease: "easeOut" as const }}
        className="mx-auto max-w-3xl px-6 text-center"
      >
        <SectionLabel>OUR FOUNDATION</SectionLabel>

        <h3 className="font-heading font-black text-2xl text-brand-dark leading-tight mt-4">
          Built on seven years of ecological data expertise
        </h3>

        <p
          className="text-base text-brand-muted mt-6 leading-relaxed"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Compass is built by the team that developed the Regen Ledger &mdash;
          one of the most sophisticated ecological data registries in the
          world. We&apos;ve worked alongside leading project developers,
          conservation organizations, and ecological scientists to build the
          data standards, verification infrastructure, and AI tools that power
          Compass. Organizations like SeaTrees, Terrasos, and Ecometric have
          built on this foundation in the crediting space. Compass brings that
          same infrastructure to bear for intelligence, reporting, and capital
          activation.
        </p>
      </motion.div>
    </section>
  );
}
