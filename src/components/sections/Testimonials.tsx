import { TESTIMONIALS } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="Trusted by technology leaders."
      intro="Feedback from the executives and engineering leaders I partner with."
      className="bg-background-elevated/40"
    >
      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={(i % 2) * 0.08}>
            <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent/40 hover:bg-card-hover">
              <span aria-hidden="true" className="text-5xl leading-none text-accent/50">
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-foreground/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-5">
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted">{t.title}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
