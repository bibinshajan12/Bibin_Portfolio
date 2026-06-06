"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SOLUTIONS } from "@/lib/solutions";
import { MOCKS } from "@/components/solutions/mocks";
import { BrowserFrame } from "@/components/solutions/BrowserFrame";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Solutions() {
  const [active, setActive] = useState(0);
  const solution = SOLUTIONS[active];
  const Mock = MOCKS[solution.id];

  return (
    <section id="solutions" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-accent">
              Solutions in Action
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-tight text-4xl font-semibold text-foreground sm:text-5xl">
              Real products, not slideware.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
              A live look at the kinds of AI systems I design and ship — explore each
              one to see the interface, the workflow, and the business outcome.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-start">
          {/* Selector list */}
          <Reveal className="min-w-0">
            <div
              role="tablist"
              aria-label="AI solutions"
              className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
            >
              {SOLUTIONS.map((s, i) => {
                const selected = i === active;
                return (
                  <button
                    key={s.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(i)}
                    className={`group relative shrink-0 rounded-2xl border px-4 py-3 text-left transition-all duration-300 lg:w-full ${
                      selected
                        ? "border-accent/40 bg-card shadow-[0_12px_40px_-24px_rgba(0,0,0,0.5)]"
                        : "border-transparent hover:border-border hover:bg-card/60"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold transition-colors sm:flex ${
                          selected ? "bg-accent text-white" : "bg-background-elevated text-muted"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="block whitespace-nowrap text-sm font-medium text-foreground lg:whitespace-normal">
                          {s.name}
                        </span>
                        <span className="hidden text-xs text-muted lg:block">
                          {s.category}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Active solution: mock + details */}
          <div className="min-w-0 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <BrowserFrame url={solution.url}>
                  <div className="aspect-[16/10] w-full">
                    <Mock />
                  </div>
                </BrowserFrame>

                <div className="mt-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      {solution.category}
                    </span>
                    <span className="text-xs text-muted">{solution.url}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold text-foreground">
                    {solution.name}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">
                    {solution.tagline}
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-[1.3fr_1fr]">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Key capabilities
                      </p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {solution.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-foreground/90">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 shrink-0 text-accent" aria-hidden="true">
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-border bg-card p-5">
                      <p className="text-3xl font-semibold tracking-tight text-accent">
                        {solution.metric.value}
                      </p>
                      <p className="mt-1 text-xs text-muted">{solution.metric.label}</p>
                      <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-strong">
                        {solution.outcome}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl border border-dashed border-border bg-background-elevated/40 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      How it works
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                      {solution.workflow}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
