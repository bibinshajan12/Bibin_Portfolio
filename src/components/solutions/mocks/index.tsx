"use client";

import { ComponentType } from "react";
import { motion } from "framer-motion";
import { Bar, Pill, Sparkline, TypingDots } from "./atoms";

const panel = "flex h-full w-full flex-col bg-card text-foreground";

/* ───────────────────────── 1. Support Assistant ───────────────────────── */
function SupportAssistantMock() {
  return (
    <div className={`${panel} sm:flex-row`}>
      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/15 text-[10px] font-semibold text-accent">RM</div>
            <div>
              <p className="text-xs font-medium">Rachel Morgan</p>
              <p className="text-[10px] text-muted">Ticket #48213 · Billing</p>
            </div>
          </div>
          <Pill tone="amber">● Frustrated</Pill>
        </div>
        <div className="flex-1 space-y-2.5 overflow-hidden p-4">
          <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-background-elevated px-3 py-2 text-[11px] leading-relaxed">
            I was charged twice for my subscription this month. Can you fix this?
          </div>
          <div className="ml-auto flex max-w-[55%] items-center gap-1.5 rounded-2xl rounded-tr-sm bg-accent px-3 py-2 text-[11px] text-white">
            <TypingDots />
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="m-3 rounded-xl border border-accent/30 bg-accent/[0.06] p-3"
        >
          <div className="mb-1.5 flex items-center justify-between">
            <Pill tone="accent">✨ Suggested reply</Pill>
            <span className="text-[10px] text-muted">98% confidence</span>
          </div>
          <p className="text-[11px] leading-relaxed text-foreground/90">
            Hi Rachel — I&apos;m sorry for the duplicate charge. I&apos;ve confirmed it and issued a refund of $49 to your card, arriving in 3–5 days.
          </p>
          <div className="mt-2 flex gap-2">
            <span className="rounded-md bg-accent px-2.5 py-1 text-[10px] font-medium text-white">Send</span>
            <span className="rounded-md border border-border px-2.5 py-1 text-[10px] text-muted">Edit</span>
          </div>
        </motion.div>
      </div>
      <div className="hidden w-44 flex-col gap-3 border-l border-border bg-background-elevated/50 p-3 sm:flex">
        <div>
          <p className="mb-1 text-[10px] uppercase tracking-wide text-muted">Detected intent</p>
          <p className="text-[11px] font-medium">Duplicate charge</p>
        </div>
        <div>
          <p className="mb-1.5 text-[10px] uppercase tracking-wide text-muted">Suggested sources</p>
          <p className="text-[11px] text-foreground/80">Refund policy · KB-204</p>
          <p className="text-[11px] text-foreground/80">Billing FAQ · KB-118</p>
        </div>
        <div>
          <p className="mb-1 text-[10px] uppercase tracking-wide text-muted">Resolution time</p>
          <p className="text-lg font-semibold text-accent">1m 12s</p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── 2. Knowledge Chatbot ───────────────────────── */
function KnowledgeChatbotMock() {
  return (
    <div className={`${panel} p-4`}>
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-accent/15 text-accent">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/></svg>
        </div>
        <p className="text-xs font-semibold">Acme Knowledge Assistant</p>
        <Pill tone="green">● Secured</Pill>
      </div>
      <div className="ml-auto mb-3 max-w-[75%] rounded-2xl rounded-tr-sm bg-background-elevated px-3 py-2 text-[11px]">
        What&apos;s our parental leave policy for new managers?
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-background-elevated/60 p-3"
      >
        <p className="text-[11px] leading-relaxed text-foreground/90">
          Eligible employees receive <strong>16 weeks of paid parental leave</strong>. Managers should submit the request at least 30 days in advance through the HR portal.
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {["People Handbook · p.42", "Leave Policy 2025", "HR Portal Guide"].map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.15 }}
              className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-[10px] text-muted-strong"
            >
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
              {s}
            </motion.span>
          ))}
        </div>
      </motion.div>
      <div className="mt-auto flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2">
        <span className="text-[11px] text-muted">Ask anything about your company…</span>
        <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </div>
    </div>
  );
}

/* ───────────────────── 3. Document Intelligence ───────────────────── */
function DocIntelligenceMock() {
  const fields = [
    ["Invoice #", "INV-2025-0934", 99],
    ["Vendor", "Northwind Logistics", 97],
    ["Total amount", "$24,580.00", 99],
    ["Due date", "Apr 14, 2025", 94],
    ["Tax ID", "82-4471092", 91],
  ] as const;
  return (
    <div className={`${panel} sm:flex-row`}>
      <div className="flex-1 border-b border-border bg-background-elevated/40 p-4 sm:border-b-0 sm:border-r">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[11px] font-medium">invoice_northwind.pdf</p>
          <Pill tone="green">Processed</Pill>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-1/2 rounded bg-foreground/15" />
          <div className="h-1.5 w-3/4 rounded bg-foreground/10" />
          <motion.div className="h-3 w-2/3 rounded bg-accent/20 ring-1 ring-accent/40" initial={{ opacity: 0.3 }} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
          <div className="h-1.5 w-full rounded bg-foreground/10" />
          <div className="h-1.5 w-5/6 rounded bg-foreground/10" />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="h-8 rounded bg-foreground/[0.07]" />
            <div className="h-8 rounded bg-accent/15 ring-1 ring-accent/30" />
          </div>
          <div className="h-1.5 w-2/3 rounded bg-foreground/10" />
        </div>
      </div>
      <div className="w-full p-4 sm:w-56">
        <p className="mb-2.5 text-[10px] uppercase tracking-wide text-muted">Extracted fields</p>
        <div className="space-y-2.5">
          {fields.map(([label, value, conf], i) => (
            <motion.div key={label} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.12 }}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted">{label}</span>
                <span className="text-[10px] font-medium text-muted-strong">{conf}%</span>
              </div>
              <p className="mb-1 truncate text-[11px] font-medium">{value}</p>
              <Bar value={conf} delay={0.3 + i * 0.12} color={conf >= 95 ? "#28c840" : "var(--accent)"} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────── 4. Analytics Dashboard ───────────────────── */
function AnalyticsDashboardMock() {
  const kpis = [
    ["Revenue", "$4.82M", "+12.4%", "green"],
    ["Active users", "38.1k", "+5.8%", "green"],
    ["Churn", "2.1%", "−0.4%", "green"],
  ] as const;
  return (
    <div className={`${panel} p-4`}>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold">Revenue Overview</p>
        <Pill tone="accent">✨ AI insight</Pill>
      </div>
      <div className="mb-3 grid grid-cols-3 gap-2">
        {kpis.map(([label, val, delta]) => (
          <div key={label} className="rounded-lg border border-border bg-background-elevated/50 p-2.5">
            <p className="text-[9px] uppercase tracking-wide text-muted">{label}</p>
            <p className="text-sm font-semibold">{val}</p>
            <p className="text-[10px] font-medium text-[#1a9c33]">{delta}</p>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-border p-3">
        <Sparkline points={[12, 18, 15, 22, 19, 28, 26, 34, 31, 42]} height={64} />
        <div className="mt-1 flex justify-between text-[9px] text-muted">
          {["Jan", "Mar", "May", "Jul", "Sep", "Nov"].map((m) => <span key={m}>{m}</span>)}
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-3 flex items-start gap-2 rounded-lg bg-accent/[0.06] p-2.5"
      >
        <span className="text-accent">✨</span>
        <p className="text-[10px] leading-relaxed text-foreground/85">
          Revenue grew <strong>12.4%</strong> MoM, driven by enterprise renewals in EMEA. Churn fell to a 12-month low.
        </p>
      </motion.div>
    </div>
  );
}

/* ───────────────────── 5. Sales Forecast ───────────────────── */
function SalesForecastMock() {
  return (
    <div className={`${panel} p-4`}>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold">Q3 Revenue Forecast</p>
        <Pill tone="green">+31% accuracy</Pill>
      </div>
      <div className="relative rounded-lg border border-border p-3">
        <svg viewBox="0 0 240 90" className="w-full" preserveAspectRatio="none" style={{ height: 90 }}>
          <motion.path
            d="M0 70 L40 60 L80 64 L120 48 L120 48 L160 38 L200 30 L240 18"
            fill="none" stroke="var(--accent)" strokeWidth="2"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.3, ease: "easeInOut" }}
          />
          <motion.path
            d="M120 60 L160 48 L200 38 L240 24 L240 8 L200 18 L160 26 L120 36 Z"
            fill="var(--accent)" fillOpacity="0.12"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.6 }}
          />
          <line x1="120" y1="0" x2="120" y2="90" stroke="var(--border)" strokeDasharray="3 3" />
        </svg>
        <div className="absolute right-3 top-2 rounded-md bg-card px-2 py-0.5 text-[9px] text-muted">Forecast →</div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[["Forecast", "$6.4M"], ["Low (P10)", "$5.8M"], ["High (P90)", "$7.1M"]].map(([l, v], i) => (
          <motion.div key={l} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.12 }} className="rounded-lg bg-background-elevated/50 p-2.5">
            <p className="text-[9px] uppercase tracking-wide text-muted">{l}</p>
            <p className="text-sm font-semibold">{v}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#febc2e]/10 p-2.5">
        <span className="text-[#b5800c]">⚠</span>
        <p className="text-[10px] text-foreground/85">3 deals at risk in pipeline — forecast adjusted down 4%.</p>
      </div>
    </div>
  );
}

/* ───────────────────── 6. ERP Copilot ───────────────────── */
function ErpCopilotMock() {
  const rows = [
    ["PO-7741", "Steel coils", "$182,400", "Approved"],
    ["PO-7742", "Hydraulic units", "$64,900", "Pending"],
    ["PO-7743", "Bearings", "$12,300", "Approved"],
  ] as const;
  return (
    <div className={`${panel} sm:flex-row`}>
      <div className="flex-1 p-4">
        <p className="mb-2.5 text-xs font-semibold">Purchase Orders</p>
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="grid grid-cols-[1fr_1.4fr_1fr_0.9fr] gap-2 border-b border-border bg-background-elevated/60 px-3 py-1.5 text-[9px] uppercase tracking-wide text-muted">
            <span>PO</span><span>Item</span><span>Value</span><span>Status</span>
          </div>
          {rows.map(([po, item, val, status], i) => (
            <div key={po} className={`grid grid-cols-[1fr_1.4fr_1fr_0.9fr] items-center gap-2 px-3 py-2 text-[10px] ${i !== rows.length - 1 ? "border-b border-border-subtle" : ""}`}>
              <span className="font-medium">{po}</span>
              <span className="truncate text-muted-strong">{item}</span>
              <span>{val}</span>
              <Pill tone={status === "Approved" ? "green" : "amber"}>{status}</Pill>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full border-t border-border bg-background-elevated/50 p-3 sm:w-52 sm:border-l sm:border-t-0">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="text-accent">✨</span>
          <p className="text-[11px] font-semibold">ERP Copilot</p>
        </div>
        <div className="mb-2 ml-auto max-w-[90%] rounded-lg rounded-tr-sm bg-card px-2.5 py-1.5 text-[10px]">
          Approve PO-7742 if under budget
        </div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="rounded-lg border border-accent/30 bg-accent/[0.06] p-2.5">
          <p className="text-[10px] leading-relaxed text-foreground/90">
            PO-7742 is <strong>8% under</strong> the Q3 procurement budget. Approving will update the vendor ledger.
          </p>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded-md bg-accent px-2 py-0.5 text-[9px] font-medium text-white">Approve</span>
            <span className="rounded-md border border-border px-2 py-0.5 text-[9px] text-muted">Review</span>
          </div>
        </motion.div>
        <p className="mt-2 text-[9px] text-muted">Action will be logged · audit-ready</p>
      </div>
    </div>
  );
}

/* ───────────────────── 7. Data Lineage ───────────────────── */
function DataLineageMock() {
  const nodes = [
    { x: 24, y: 30, label: "Salesforce", tone: "src" },
    { x: 24, y: 90, label: "Postgres", tone: "src" },
    { x: 150, y: 60, label: "dbt: stg_customers", tone: "mid" },
    { x: 280, y: 40, label: "Customer 360", tone: "model" },
    { x: 280, y: 100, label: "Revenue mart", tone: "model" },
    { x: 400, y: 70, label: "Exec Dashboard", tone: "out" },
  ];
  const edges = [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]];
  const color = (t: string) => (t === "src" ? "#8b7cff" : t === "mid" ? "var(--accent)" : t === "model" ? "#00b3a4" : "#28c840");
  return (
    <div className={`${panel} p-4`}>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-semibold">Lineage · Customer 360</p>
        <Pill tone="green">● Fresh · 4m ago</Pill>
      </div>
      <div className="relative flex-1 rounded-lg border border-border bg-background-elevated/30">
        <svg viewBox="0 0 470 140" className="h-full w-full">
          {edges.map(([a, b], i) => (
            <motion.line
              key={i} x1={nodes[a].x + 50} y1={nodes[a].y + 9} x2={nodes[b].x} y2={nodes[b].y + 9}
              stroke="var(--border)" strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
            />
          ))}
          {nodes.map((n, i) => (
            <motion.g key={n.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.12 }}>
              <rect x={n.x} y={n.y} width="50" height="18" rx="4" fill="var(--card)" stroke={color(n.tone)} strokeWidth="1.5" />
              <circle cx={n.x + 7} cy={n.y + 9} r="2.5" fill={color(n.tone)} />
            </motion.g>
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex items-center">
          {nodes.map((n) => (
            <span key={n.label} className="absolute text-[8px] font-medium text-foreground/80" style={{ left: `${(n.x / 470) * 100}%`, top: `${((n.y + 5) / 140) * 100}%`, marginLeft: 14 }}>
              {n.label}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-2 flex gap-3 text-[9px] text-muted">
        <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full" style={{ background: "#8b7cff" }} />Source</span>
        <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full" style={{ background: "var(--accent)" }} />Transform</span>
        <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full" style={{ background: "#00b3a4" }} />Model</span>
        <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full" style={{ background: "#28c840" }} />Output</span>
      </div>
    </div>
  );
}

/* ───────────────────── 8. SQL → PySpark ───────────────────── */
function SqlToPysparkMock() {
  return (
    <div className={`${panel} sm:flex-row`}>
      <div className="flex-1 border-b border-border p-3 font-mono sm:border-b-0 sm:border-r">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-sans text-muted">legacy.sql</span>
          <Pill tone="neutral">T-SQL</Pill>
        </div>
        <pre className="text-[9px] leading-relaxed text-foreground/80">
{`SELECT region,
  SUM(amount) AS total
FROM sales
WHERE year = 2025
GROUP BY region
HAVING SUM(amount) > 0`}
        </pre>
      </div>
      <div className="flex w-9 items-center justify-center bg-background-elevated/50">
        <motion.span className="text-accent" animate={{ x: [0, 3, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </motion.span>
      </div>
      <div className="flex-1 p-3 font-mono">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-sans text-muted">pipeline.py</span>
          <Pill tone="green">✓ Validated</Pill>
        </div>
        <motion.pre initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }} className="text-[9px] leading-relaxed text-foreground/80">
{`(spark.table("sales")
  .filter(col("year") == 2025)
  .groupBy("region")
  .agg(sum("amount")
    .alias("total"))
  .filter(col("total") > 0))`}
        </motion.pre>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-2 flex items-center gap-1.5 text-[9px] font-sans text-[#1a9c33]">
          <span>✓</span> 1,284 rows match — output verified
        </motion.div>
      </div>
    </div>
  );
}

/* ───────────────────── 9. Workflow Automation ───────────────────── */
function WorkflowAutomationMock() {
  const steps = [
    ["Email received", "done"],
    ["Classify intent (AI)", "done"],
    ["Extract order data", "done"],
    ["Update ERP", "running"],
    ["Notify customer", "queued"],
  ] as const;
  return (
    <div className={`${panel} p-4`}>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold">Order Intake Flow</p>
        <Pill tone="accent">● Running</Pill>
      </div>
      <div className="space-y-2">
        {steps.map(([label, state], i) => (
          <motion.div key={label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }} className="flex items-center gap-2.5 rounded-lg border border-border bg-background-elevated/40 px-3 py-2">
            <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] ${state === "done" ? "bg-[#28c840]/15 text-[#1a9c33]" : state === "running" ? "bg-accent/15 text-accent" : "bg-background-elevated text-muted"}`}>
              {state === "done" ? "✓" : state === "running" ? (
                <motion.span className="block h-2.5 w-2.5 rounded-full border-2 border-accent border-t-transparent" animate={{ rotate: 360 }} transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }} />
              ) : i + 1}
            </span>
            <span className="flex-1 text-[11px] font-medium">{label}</span>
            <span className="text-[9px] text-muted">{state === "done" ? "0.4s" : state === "running" ? "…" : "queued"}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-border pt-2.5 text-[9px] text-muted">
        <span>Run #18,442</span>
        <span>4 of 5 steps · 99.7% success rate</span>
      </div>
    </div>
  );
}

/* ───────────────────── 10. Exec Insights ───────────────────── */
function ExecInsightsMock() {
  const tiles = [
    ["Revenue", "$4.82M", "+12%", 78],
    ["Margin", "41.2%", "+1.8pt", 62],
    ["NPS", "64", "+6", 84],
  ] as const;
  return (
    <div className={`${panel} p-4`}>
      <div className="mb-3 flex items-center gap-2">
        <span className="text-accent">✨</span>
        <p className="text-xs font-semibold">Morning Briefing</p>
        <span className="ml-auto text-[9px] text-muted">Today, 7:00 AM</span>
      </div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="rounded-lg border border-border bg-background-elevated/40 p-3">
        <p className="text-[11px] leading-relaxed text-foreground/90">
          The business is <strong>tracking ahead of plan</strong>. Revenue is up 12% MoM on strong EMEA renewals, while margin improved on lower cloud spend. One watch item: <span className="text-[#b5800c]">support backlog rose 9%</span>.
        </p>
      </motion.div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {tiles.map(([label, val, delta, bar], i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.12 }} className="rounded-lg border border-border p-2.5">
            <p className="text-[9px] uppercase tracking-wide text-muted">{label}</p>
            <p className="text-sm font-semibold">{val}</p>
            <p className="mb-1.5 text-[9px] font-medium text-[#1a9c33]">{delta}</p>
            <Bar value={bar} delay={0.6 + i * 0.12} />
          </motion.div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2">
        <span className="text-[11px] text-muted">Ask a follow-up…</span>
        <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </div>
    </div>
  );
}

export const MOCKS: Record<string, ComponentType> = {
  "support-assistant": SupportAssistantMock,
  "knowledge-chatbot": KnowledgeChatbotMock,
  "document-intelligence": DocIntelligenceMock,
  "analytics-dashboard": AnalyticsDashboardMock,
  "sales-forecast": SalesForecastMock,
  "erp-copilot": ErpCopilotMock,
  "data-lineage": DataLineageMock,
  "sql-to-pyspark": SqlToPysparkMock,
  "workflow-automation": WorkflowAutomationMock,
  "exec-insights": ExecInsightsMock,
};
