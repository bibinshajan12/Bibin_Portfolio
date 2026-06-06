import { SERVICES } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Strategy through delivery, end to end."
      intro="Five focused practices that take enterprise AI from ambition to production — and to measurable outcomes."
      className="bg-background-elevated/40"
    >
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => (
          <Reveal
            key={service.title}
            delay={(i % 3) * 0.08}
            className={i === 0 ? "lg:col-span-2" : ""}
          >
            <article className="group h-full rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-card-hover hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.45)]">
              <h3 className="text-xl font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {service.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border-subtle bg-background-elevated px-3 py-1 text-sm text-muted-strong transition-colors group-hover:border-border"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
