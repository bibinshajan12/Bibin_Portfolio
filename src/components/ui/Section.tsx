import { ReactNode } from "react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
  align = "left",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "";
  return (
    <section id={id} className={`scroll-mt-24 py-24 sm:py-32 ${className}`}>
      <Container>
        {(eyebrow || title || intro) && (
          <div className={`max-w-3xl ${alignment}`}>
            {eyebrow && (
              <Reveal>
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-accent">
                  {eyebrow}
                </p>
              </Reveal>
            )}
            {title && (
              <Reveal delay={0.05}>
                <h2 className="heading-tight text-4xl font-semibold text-foreground sm:text-5xl">
                  {title}
                </h2>
              </Reveal>
            )}
            {intro && (
              <Reveal delay={0.1}>
                <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
                  {intro}
                </p>
              </Reveal>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
