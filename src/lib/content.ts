export const SITE = {
  name: "Bibin Shajan",
  role: "AI Architect & Enterprise Technology Consultant",
  tagline: "Transforming Enterprise Ideas into AI-Powered Business Outcomes",
  taglineAlt: "AI Strategy. Enterprise Architecture. Real Business Impact.",
  email: "bibinmoolakkara@gmail.com",
  linkedin: "https://www.linkedin.com/in/bibinshajan",
  calendly: "https://calendly.com/bibinshajan/consultation",
  url: "https://bibinshajan.com",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Expertise", href: "#expertise" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  eyebrow: "Enterprise AI Consulting",
  headline: "Building the Future of Enterprise AI",
  subheadline:
    "I help organizations design, build, and scale AI, Data, and Cloud solutions that drive measurable business value.",
  primaryCta: { label: "Book a Consultation", href: "#contact" },
  secondaryCta: { label: "View Services", href: "#services" },
};

export const ABOUT = {
  heading: "From enterprise complexity to AI clarity.",
  lead: "I'm Bibin Shajan — an Engineering Manager and AI Architect with over 11 years building and leading enterprise-scale technology platforms.",
  body: [
    "I partner with executive teams to turn ambitious AI ambitions into production systems that deliver real, measurable outcomes. My work spans the full arc of modern enterprise technology: AI strategy, generative and agentic AI platforms, data engineering, and cloud architecture.",
    "Having led large engineering teams and delivered platforms used across the enterprise, I bring a business-first lens to every engagement — balancing innovation with governance, scale, and long-term maintainability.",
  ],
  roles: [
    "Engineering Manager",
    "AI Architect",
    "Cloud Solution Architect",
    "Data Engineering Leader",
    "Enterprise Technology Consultant",
  ],
  stack: [
    "Azure",
    "OpenAI",
    "Databricks",
    "Kubernetes",
    "Python",
    "Cloud Architecture",
    "Data Platforms",
    "Enterprise AI",
  ],
  stats: [
    { value: "11+", label: "Years of experience" },
    { value: "Enterprise", label: "Scale delivery" },
    { value: "Teams", label: "Engineering leadership" },
    { value: "End-to-end", label: "Platform ownership" },
  ],
};

export type Service = {
  title: string;
  description: string;
  items: string[];
};

export const SERVICES: Service[] = [
  {
    title: "AI Strategy & Consulting",
    description:
      "Executive-level guidance to define where AI creates value and how to capture it responsibly.",
    items: ["AI Roadmaps", "AI Adoption Programs", "GenAI Strategy", "AI Governance"],
  },
  {
    title: "Enterprise AI Solutions",
    description:
      "Production-grade AI systems built on your knowledge, your data, and your security posture.",
    items: [
      "RAG Platforms",
      "Custom AI Assistants",
      "Knowledge Management Systems",
      "Agentic AI Solutions",
    ],
  },
  {
    title: "Data Engineering & Analytics",
    description:
      "Modern data platforms that make enterprise data trustworthy, governed, and AI-ready.",
    items: ["Databricks", "PySpark", "Data Lakes", "Data Warehousing", "Data Governance"],
  },
  {
    title: "Cloud Architecture",
    description:
      "Scalable, resilient cloud foundations engineered for performance and cost efficiency.",
    items: ["Azure Architecture", "Kubernetes", "Platform Engineering", "DevOps", "Cloud Modernization"],
  },
  {
    title: "Executive Technology Advisory",
    description:
      "A trusted technical partner in the room for the decisions that shape your roadmap.",
    items: ["CTO Advisory", "Technology Assessments", "Architecture Reviews", "Digital Transformation"],
  },
];

export const EXPERTISE = [
  "Artificial Intelligence",
  "Generative AI",
  "Azure OpenAI",
  "Multi-Agent Systems",
  "Databricks",
  "Data Engineering",
  "Cloud Architecture",
  "Kubernetes",
  "Python",
  "Enterprise Integration",
  "Solution Architecture",
  "DevOps",
];

export type CaseStudy = {
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  tech: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Enterprise AI Assistant Platform",
    challenge:
      "Knowledge was scattered across thousands of documents and systems, slowing every team that needed answers.",
    solution:
      "Designed a secure, RAG-based assistant platform with role-aware retrieval, grounded responses, and full auditability across the organization.",
    outcome:
      "Cut time-to-answer dramatically and established a reusable AI foundation adopted across multiple business units.",
    tech: ["Azure OpenAI", "RAG", "Vector Search", "Kubernetes", "Python"],
  },
  {
    title: "AI-Powered ERP Knowledge Assistant",
    challenge:
      "ERP power-users relied on tribal knowledge and lengthy manuals to resolve complex configuration questions.",
    solution:
      "Built a domain-tuned assistant grounded in ERP documentation and process data, with guardrails and source citations.",
    outcome:
      "Reduced support escalations and accelerated onboarding for new ERP analysts.",
    tech: ["Azure OpenAI", "LangChain", "RAG", "Data Governance"],
  },
  {
    title: "SQL-to-PySpark Modernization Accelerator",
    challenge:
      "A large legacy SQL estate blocked migration to a modern lakehouse and slowed analytics delivery.",
    solution:
      "Created an AI-assisted accelerator to translate and validate SQL into optimized PySpark on Databricks at scale.",
    outcome:
      "Compressed a multi-month migration timeline and standardized modern data pipelines.",
    tech: ["Databricks", "PySpark", "Azure", "GenAI"],
  },
  {
    title: "Customer 360 Analytics Platform",
    challenge:
      "Fragmented customer data prevented a unified, trustworthy view for analytics and personalization.",
    solution:
      "Architected a governed lakehouse unifying sources into a Customer 360 model with quality and lineage controls.",
    outcome:
      "Enabled reliable enterprise reporting and powered downstream AI use cases on clean data.",
    tech: ["Databricks", "Data Lake", "Data Governance", "Azure"],
  },
  {
    title: "Cloud Migration & Modernization Program",
    challenge:
      "Aging on-premise infrastructure limited scalability, resilience, and engineering velocity.",
    solution:
      "Led a phased migration to a Kubernetes-based Azure platform with IaC, CI/CD, and observability built in.",
    outcome:
      "Improved reliability and release velocity while reducing operational overhead.",
    tech: ["Azure", "Kubernetes", "DevOps", "Platform Engineering"],
  },
];

export const WHY = [
  {
    title: "11+ Years Experience",
    description:
      "More than a decade architecting and delivering enterprise technology across industries.",
  },
  {
    title: "Enterprise-Scale Delivery",
    description:
      "Proven track record shipping platforms that operate reliably at organizational scale.",
  },
  {
    title: "Leadership Experience",
    description:
      "Built and led high-performing engineering teams from strategy through delivery.",
  },
  {
    title: "Business-First Thinking",
    description:
      "Every architectural decision is anchored to measurable business outcomes.",
  },
  {
    title: "AI Specialization",
    description:
      "Deep, hands-on focus on generative, agentic, and enterprise AI systems.",
  },
  {
    title: "End-to-End Ownership",
    description:
      "From strategy and architecture to production and adoption — accountable throughout.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Bibin translated a vague AI ambition into a concrete, governed platform our teams actually use every day. Rare combination of strategy and deep technical depth.",
    name: "A. Mercer",
    title: "Chief Information Officer",
  },
  {
    quote:
      "One of the few architects who can hold both the boardroom conversation and the production code review. He raised the bar for our entire engineering org.",
    name: "D. Whitfield",
    title: "Chief Technology Officer",
  },
  {
    quote:
      "He delivered an enterprise AI assistant that passed security, scaled cleanly, and shipped on time. Business-first, pragmatic, and exceptional under pressure.",
    name: "S. Nakamura",
    title: "VP of Engineering",
  },
  {
    quote:
      "Bibin made our roadmap clearer and our bets smarter. The AI strategy work paid for itself within the first quarter of execution.",
    name: "L. Okafor",
    title: "Head of Product",
  },
];

export const CONTACT = {
  heading: "Let's Build Something Transformational",
  subheading:
    "Tell me about your goals. I'll bring the strategy, architecture, and delivery to get you there.",
};
