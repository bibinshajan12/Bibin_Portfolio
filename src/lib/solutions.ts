export type SolutionMeta = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  features: string[];
  workflow: string;
  outcome: string;
  metric: { value: string; label: string };
  url: string;
};

export const SOLUTIONS: SolutionMeta[] = [
  {
    id: "support-assistant",
    name: "AI Customer Support Assistant",
    category: "Conversational AI",
    tagline:
      "An agent copilot that drafts grounded replies, reads sentiment, and resolves tickets faster.",
    features: [
      "Real-time suggested responses",
      "Live sentiment & intent detection",
      "Knowledge-grounded answers with citations",
      "One-click send & escalation",
    ],
    workflow:
      "Customer message → intent + sentiment → retrieval from help center → drafted reply for agent approval.",
    outcome: "Faster resolutions and consistent, on-brand answers at scale.",
    metric: { value: "−42%", label: "Avg. handle time" },
    url: "support.acme-ai.app",
  },
  {
    id: "knowledge-chatbot",
    name: "Enterprise Knowledge Chatbot",
    category: "Knowledge & Search",
    tagline:
      "A secure assistant that answers from your internal documents — always with sources.",
    features: [
      "Retrieval-augmented generation (RAG)",
      "Role-aware access controls",
      "Inline source citations",
      "Multi-format ingestion",
    ],
    workflow:
      "Question → permission-scoped search → grounded synthesis → answer with linked sources.",
    outcome: "Employees self-serve answers instead of chasing tribal knowledge.",
    metric: { value: "3.5×", label: "Faster time-to-answer" },
    url: "ask.acme-ai.app",
  },
  {
    id: "document-intelligence",
    name: "Document Intelligence Platform",
    category: "Document AI",
    tagline:
      "Turn unstructured contracts, invoices, and forms into clean, structured data.",
    features: [
      "Entity & field extraction",
      "Confidence scoring per field",
      "Human-in-the-loop review",
      "Export to ERP / data warehouse",
    ],
    workflow:
      "Upload document → OCR + extraction → confidence-ranked fields → reviewer approval → structured output.",
    outcome: "Eliminate manual data entry and accelerate back-office operations.",
    metric: { value: "98.6%", label: "Extraction accuracy" },
    url: "docs.acme-ai.app",
  },
  {
    id: "analytics-dashboard",
    name: "AI-Powered Analytics Dashboard",
    category: "Analytics",
    tagline:
      "Self-updating dashboards with natural-language insights surfaced automatically.",
    features: [
      "Live KPI monitoring",
      "Auto-generated narrative insights",
      "Anomaly detection",
      "Ask-your-data in plain English",
    ],
    workflow:
      "Streaming metrics → anomaly detection → AI narrative → executive-ready dashboard.",
    outcome: "Decision-makers see what changed and why — without a data team.",
    metric: { value: "Real-time", label: "Insight delivery" },
    url: "insights.acme-ai.app",
  },
  {
    id: "sales-forecast",
    name: "Sales Forecasting Assistant",
    category: "Forecasting",
    tagline:
      "Probabilistic revenue forecasts with confidence bands and driver explanations.",
    features: [
      "ML forecast with confidence intervals",
      "Scenario & what-if modeling",
      "Pipeline risk flagging",
      "Driver-level explainability",
    ],
    workflow:
      "Historical + pipeline data → forecast model → confidence bands → explained projection.",
    outcome: "More accurate planning and earlier visibility into risk.",
    metric: { value: "+31%", label: "Forecast accuracy" },
    url: "forecast.acme-ai.app",
  },
  {
    id: "erp-copilot",
    name: "ERP AI Copilot",
    category: "Enterprise Copilot",
    tagline:
      "A natural-language copilot embedded in your ERP for queries, actions, and guidance.",
    features: [
      "Conversational ERP queries",
      "Guided transaction workflows",
      "Policy-aware recommendations",
      "Audit-ready action logging",
    ],
    workflow:
      "User intent → ERP context lookup → suggested action → confirm → executed & logged.",
    outcome: "Power-user productivity for every employee, with full governance.",
    metric: { value: "−60%", label: "Task completion time" },
    url: "erp.acme-ai.app",
  },
  {
    id: "data-lineage",
    name: "Data Lineage Visualization Tool",
    category: "Data Engineering",
    tagline:
      "See exactly how data flows from source to dashboard — with impact analysis.",
    features: [
      "End-to-end lineage graph",
      "Column-level tracing",
      "Impact & dependency analysis",
      "Freshness & quality signals",
    ],
    workflow:
      "Sources → pipelines → models → dashboards, traced and visualized automatically.",
    outcome: "Trust your data and change pipelines without breaking downstream.",
    metric: { value: "100%", label: "Pipeline visibility" },
    url: "lineage.acme-ai.app",
  },
  {
    id: "sql-to-pyspark",
    name: "SQL-to-PySpark Conversion Platform",
    category: "Data Engineering",
    tagline:
      "Modernize legacy SQL into optimized, validated PySpark for the lakehouse.",
    features: [
      "AI-assisted code translation",
      "Automated validation & diffing",
      "Optimization suggestions",
      "Batch migration at scale",
    ],
    workflow:
      "Legacy SQL → AI translation → automated test validation → production PySpark.",
    outcome: "Compress multi-month migrations into weeks with confidence.",
    metric: { value: "8×", label: "Migration speed" },
    url: "migrate.acme-ai.app",
  },
  {
    id: "workflow-automation",
    name: "AI Workflow Automation Dashboard",
    category: "Automation",
    tagline:
      "Design, run, and monitor AI-driven workflows that connect your systems.",
    features: [
      "Visual workflow builder",
      "AI decision steps",
      "Live run monitoring",
      "Retry & error handling",
    ],
    workflow:
      "Trigger → AI + system steps → conditional routing → monitored, retryable runs.",
    outcome: "Automate complex processes that previously required manual handoffs.",
    metric: { value: "12k+", label: "Tasks automated / mo" },
    url: "flows.acme-ai.app",
  },
  {
    id: "exec-insights",
    name: "Executive Business Insights Assistant",
    category: "Executive AI",
    tagline:
      "A daily briefing that turns enterprise data into a concise narrative for leaders.",
    features: [
      "Auto-generated executive briefings",
      "Cross-domain metric synthesis",
      "Trend & risk highlights",
      "Ask follow-up questions",
    ],
    workflow:
      "Enterprise metrics → synthesis → narrative briefing → interactive follow-up.",
    outcome: "Leaders start the day with clarity, not a backlog of dashboards.",
    metric: { value: "Daily", label: "Executive briefings" },
    url: "brief.acme-ai.app",
  },
];
