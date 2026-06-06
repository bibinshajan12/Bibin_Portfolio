"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HERO, SITE } from "@/lib/content";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <motion.div style={reduce ? undefined : { y: bgY }} className="absolute inset-0">
        <HeroBackdrop />
      </motion.div>

      <Container className="relative z-10 py-32 text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={
            reduce
              ? undefined
              : { y: contentY, opacity: contentOpacity, scale: contentScale }
          }
          className="mx-auto max-w-4xl"
        >
          <motion.p
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-sm font-medium text-muted-strong backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {HERO.eyebrow}
          </motion.p>

          <motion.h1
            variants={item}
            className="heading-tight text-5xl font-semibold text-foreground sm:text-7xl lg:text-[5.25rem]"
          >
            {HERO.headline}
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-strong sm:text-xl"
          >
            {HERO.subheadline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href={HERO.primaryCta.href}
              className="inline-flex w-full items-center justify-center rounded-full bg-accent px-8 py-3.5 text-base font-medium text-white shadow-sm transition-all duration-300 hover:scale-[1.03] hover:bg-accent-hover active:scale-[0.98] sm:w-auto"
            >
              {HERO.primaryCta.label}
            </a>
            <a
              href={HERO.secondaryCta.href}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-border bg-card/50 px-8 py-3.5 text-base font-medium text-foreground backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:bg-background-elevated active:scale-[0.98] sm:w-auto"
            >
              {HERO.secondaryCta.label}
              <span aria-hidden="true">→</span>
            </a>
          </motion.div>

          <motion.p variants={item} className="mt-8 text-sm text-muted">
            {SITE.tagline}
          </motion.p>
        </motion.div>
      </Container>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        style={reduce ? undefined : { opacity: contentOpacity }}
      >
        <motion.span
          className="flex h-9 w-5 items-start justify-center rounded-full border border-border p-1.5"
          animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.span
            className="h-1.5 w-1 rounded-full bg-muted"
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.span>
      </motion.div>
    </section>
  );
}

function HeroBackdrop() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="animate-drift absolute -top-1/3 left-1/2 h-[55rem] w-[55rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,113,227,0.14),transparent_62%)] blur-3xl dark:bg-[radial-gradient(circle_at_center,rgba(41,151,255,0.14),transparent_62%)]" />
        <div className="animate-drift-alt absolute top-1/4 -left-40 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(120,80,255,0.10),transparent_62%)] blur-3xl" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
