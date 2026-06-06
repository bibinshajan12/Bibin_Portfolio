import { ABOUT } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-accent">
                About
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="heading-tight text-4xl font-semibold text-foreground sm:text-5xl">
                {ABOUT.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-muted-strong sm:text-xl">
                {ABOUT.lead}
              </p>
            </Reveal>
            {ABOUT.body.map((para, i) => (
              <Reveal key={i} delay={0.15 + i * 0.05}>
                <p className="mt-5 text-base leading-relaxed text-muted">{para}</p>
              </Reveal>
            ))}

            <Reveal delay={0.25}>
              <div className="mt-8 flex flex-wrap gap-2">
                {ABOUT.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-foreground/80"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-8">
            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border">
                {ABOUT.stats.map((stat) => (
                  <div key={stat.label} className="bg-card p-7">
                    <p className="text-3xl font-semibold tracking-tight text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-3xl border border-border bg-card p-7">
                <p className="text-sm font-medium text-foreground">Core stack</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {ABOUT.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-background-elevated px-3 py-1.5 text-sm text-muted-strong"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
