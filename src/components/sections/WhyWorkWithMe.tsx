import { WHY } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function WhyWorkWithMe() {
  return (
    <Section
      id="why"
      eyebrow="Why Work With Me"
      title="A partner who owns the outcome."
      intro="The combination of leadership, enterprise scale, and hands-on AI depth that de-risks your most important initiatives."
    >
      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {WHY.map((item, i) => (
          <Reveal key={item.title} delay={(i % 3) * 0.06}>
            <div className="group h-full bg-card p-8 transition-colors duration-300 hover:bg-card-hover">
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-semibold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
