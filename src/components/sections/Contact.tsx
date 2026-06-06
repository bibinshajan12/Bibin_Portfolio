"use client";

import { FormEvent, useState } from "react";
import { CONTACT, SITE } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const company = String(data.get("company") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Consultation request — ${name || "New inquiry"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${data.get("email") || ""}\n\n${message}`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Reveal>
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-accent">
                Contact
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="heading-tight text-4xl font-semibold text-foreground sm:text-5xl">
                {CONTACT.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
                {CONTACT.subheading}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 space-y-4">
                <ContactRow label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
                <ContactRow label="LinkedIn" value="Connect on LinkedIn" href={SITE.linkedin} external />
                <ContactRow
                  label="Schedule"
                  value="Book a time via Calendly"
                  href={SITE.calendly}
                  external
                />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 rounded-2xl border border-dashed border-border bg-background-elevated/50 p-5 text-sm text-muted">
                <span className="font-medium text-foreground">Calendly integration:</span>{" "}
                embed your scheduling widget here, or use the booking link above.
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-border bg-card p-8 sm:p-10">
              {sent ? (
                <div className="flex h-full min-h-[20rem] flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-foreground">
                    Your email client is opening
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-muted">
                    If it didn&apos;t, reach me directly at{" "}
                    <a href={`mailto:${SITE.email}`} className="text-accent hover:underline">
                      {SITE.email}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" name="name" autoComplete="name" required />
                    <Field label="Company" name="company" autoComplete="organization" />
                  </div>
                  <Field label="Work email" name="email" type="email" autoComplete="email" required />
                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                      How can I help?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell me about your goals, timeline, and where AI could create value…"
                      className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-accent px-6 py-3.5 text-base font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:bg-accent-hover active:scale-[0.98]"
                  >
                    Request a Consultation
                  </button>
                  <p className="text-center text-xs text-muted">
                    Typically responds within 1–2 business days.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
      />
    </div>
  );
}

function ContactRow({
  label,
  value,
  href,
  external = false,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 transition-all duration-300 hover:border-accent/40 hover:bg-card-hover"
    >
      <span>
        <span className="block text-xs font-medium uppercase tracking-[0.14em] text-muted">
          {label}
        </span>
        <span className="mt-1 block text-base text-foreground">{value}</span>
      </span>
      <span aria-hidden="true" className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent">
        →
      </span>
    </a>
  );
}
