import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeScript } from "@/components/theme/ThemeScript";
import { SmokeBackground } from "@/components/visual/SmokeBackground";
import { SmoothScroll } from "@/components/visual/SmoothScroll";
import { SITE } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Bibin Shajan — AI Architect and Enterprise Technology Consultant. I help organizations design, build, and scale AI, Data, and Cloud solutions that drive measurable business value.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s — ${SITE.name}`,
  },
  description,
  keywords: [
    "AI Consulting",
    "Enterprise AI",
    "AI Strategy",
    "Enterprise Architecture",
    "Generative AI",
    "Azure OpenAI",
    "Databricks",
    "Cloud Architecture",
    "Data Engineering",
    "CTO Advisory",
    "Bibin Shajan",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    url: SITE.url,
    title: `${SITE.name} — ${SITE.role}`,
    description,
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.role}`,
    description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE.url },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  email: SITE.email,
  url: SITE.url,
  sameAs: [SITE.linkedin],
  knowsAbout: [
    "Artificial Intelligence",
    "Generative AI",
    "Enterprise Architecture",
    "Cloud Architecture",
    "Data Engineering",
    "Azure",
    "Databricks",
    "Kubernetes",
  ],
  description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <ThemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#contact"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to contact
        </a>
        <SmokeBackground />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
