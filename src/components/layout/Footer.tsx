import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/content";

const footerNav = [
  {
    heading: "Explore",
    links: [
      { label: "Services", href: "#services" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "LinkedIn", href: SITE.linkedin, external: true },
      { label: "Email", href: `mailto:${SITE.email}`, external: false },
      { label: "Book a Consultation", href: "#contact", external: false },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-elevated/40">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="text-lg font-semibold text-foreground">{SITE.name}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {SITE.taglineAlt}
            </p>
          </div>
          {footerNav.map((col) => (
            <div key={col.heading}>
              <p className="text-sm font-medium text-foreground">{col.heading}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted">
            AI Strategy · Enterprise Architecture · Real Business Impact
          </p>
        </div>
      </Container>
    </footer>
  );
}
