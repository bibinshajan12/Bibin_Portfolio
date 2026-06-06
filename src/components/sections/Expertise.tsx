"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EXPERTISE } from "@/lib/content";
import { Section } from "@/components/ui/Section";

export function Expertise() {
  const reduce = useReducedMotion();

  return (
    <Section
      id="expertise"
      eyebrow="Expertise"
      title="A deep, modern technology toolkit."
      intro="Hands-on depth across the disciplines that enterprise AI actually requires."
    >
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.05 } },
        }}
        className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        {EXPERTISE.map((skill) => (
          <motion.li
            key={skill}
            variants={{
              hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-colors duration-300 hover:border-accent/40"
          >
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-accent/5 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative text-base font-medium text-foreground">
              {skill}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
