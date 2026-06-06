import { CASE_STUDIES } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function CaseStudies() {
  return (
    <Section
      id="case-studies"
      eyebrow="Case Studies"
      title="Outcomes, not just deliverables."
      intro="Representative engagements showing how strategy and architecture translate into business value."
      className="bg-background-elevated/40"
    >
      <div className="mt-16 space-y-5">
        {CASE_STUDIES.map((cs, i) => (
          <Reveal key={cs.title} delay={(i % 2) * 0.06}>
            <article className="group grid gap-8 rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent/40 hover:bg-card-hover sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-medium text-accent">
                  Case Study {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
                  {cs.title}
                </h3>
                <div className="mt-6 flex flex-wrap gap-2">
                  {cs.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border-subtle bg-background-elevated px-3 py-1 text-xs font-medium text-muted-strong"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <dl className="grid gap-6 sm:grid-cols-3">
                <Detail term="Challenge" value={cs.challenge} />
                <Detail term="Solution" value={cs.solution} />
                <Detail term="Outcome" value={cs.outcome} accent />
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Detail({
  term,
  value,
  accent = false,
}: {
  term: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div>
      <dt
        className={`text-xs font-semibold uppercase tracking-[0.14em] ${
          accent ? "text-accent" : "text-muted"
        }`}
      >
        {term}
      </dt>
      <dd
        className={`mt-2 text-sm leading-relaxed ${
          accent ? "text-foreground" : "text-muted-strong"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
