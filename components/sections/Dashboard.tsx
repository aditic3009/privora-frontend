'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Bell,
  Server,
  ShieldCheck,
  Clock,
  ChevronRight,
  CircleDot,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { SectionTag, Reveal, StatePill } from '../site/primitives';

type Tab = 'overview' | 'decisions' | 'audit' | 'rules';

const SERVICES = [
  { name: 'DraftAssist Cloud', status: 'policy-changed', version: 'v2.0', tag: 'AI TRAINING', tone: 'block' },
  { name: 'Notion-like Workspace', status: 'stable', version: 'v1.4', tag: 'CLEAN', tone: 'allow' },
  { name: 'Translatr API', status: 'review', version: 'v3.1', tag: 'AMBIGUOUS', tone: 'review' },
  { name: 'StorageBin', status: 'stable', version: 'v2.2', tag: 'CLEAN', tone: 'allow' },
  { name: 'Inferno LLM', status: 'policy-changed', version: 'v5.0', tag: 'RETENTION', tone: 'block' },
];

const DECISIONS = [
  { time: '14:33:41', agent: 'research-agent', dest: 'DraftAssist Cloud', data: 'Confidential', state: 'BLOCK' },
  { time: '14:31:08', agent: 'summary-agent', dest: 'Notion-like Workspace', data: 'Public', state: 'ALLOW' },
  { time: '14:28:55', agent: 'translate-agent', dest: 'Translatr API', data: 'Confidential', state: 'REVIEW' },
  { time: '14:24:12', agent: 'archive-agent', dest: 'StorageBin', data: 'Public', state: 'ALLOW' },
  { time: '14:19:37', agent: 'draft-agent', dest: 'Inferno LLM', data: 'Confidential', state: 'BLOCK' },
  { time: '14:15:02', agent: 'summary-agent', dest: 'Notion-like Workspace', data: 'Internal', state: 'ALLOW' },
];

const AUDIT = [
  { t: '14:33:41', c: 'BLOCK — research-agent → DraftAssist Cloud', detail: 'Rule “no-training” triggered by clause v2.0 §4.2', tone: 'block' },
  { t: '14:32:07', c: 'Policy change detected — DraftAssist Cloud v1.9 → v2.0', detail: 'AI-training clause added; retention unchanged', tone: 'review' },
  { t: '14:28:55', c: 'REVIEW — translate-agent → Translatr API', detail: 'Ambiguous improvement language pending review', tone: 'review' },
  { t: '14:19:37', c: 'BLOCK — draft-agent → Inferno LLM', detail: 'Retention extended to 180d; conflicts with 30d rule', tone: 'block' },
  { t: '14:02:14', c: 'Policy change detected — Inferno LLM v4.8 → v5.0', detail: 'Retention clause changed 30d → 180d', tone: 'review' },
];

const RULES = [
  { id: 'R-01', text: 'Confidential documents must never reach services that train on user content.', matches: 2, tone: 'block' },
  { id: 'R-02', text: 'Public data may be shared with services that do not train on user content.', matches: 18, tone: 'allow' },
  { id: 'R-03', text: 'Services with ambiguous improvement language require human review.', matches: 1, tone: 'review' },
  { id: 'R-04', text: 'Retention must not exceed 30 days for any confidential destination.', matches: 1, tone: 'block' },
];

const TABS: { id: Tab; label: string; icon: any }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'decisions', label: 'Gateway Decisions', icon: ShieldCheck },
  { id: 'audit', label: 'Audit Trail', icon: Clock },
  { id: 'rules', label: 'Policy Rules', icon: CircleDot },
];

export function Dashboard() {
  const [tab, setTab] = useState<Tab>('overview');

  return (
    <section id="dashboard" className="relative w-full overflow-hidden bg-background py-28 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[40vh] w-[40vh] rounded-full bg-primary/8 blur-[130px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <SectionTag index="05">Interactive Dashboard Preview</SectionTag>
        </Reveal>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <Reveal delay={0.08}>
            <h2 className="max-w-2xl font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.02] tracking-tight text-balance">
              What Privora could look like, day to day.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="flex items-center gap-2 border border-review/40 bg-review/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-review">
              <AlertTriangle className="h-3 w-3" />
              Sample data — not a live deployment
            </div>
          </Reveal>
        </div>

        {/* dashboard frame */}
        <Reveal delay={0.12}>
          <div className="mt-10 overflow-hidden border border-border bg-background-soft/70 backdrop-blur-sm">
            {/* top bar */}
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-block/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-review/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-allow/70" />
                </div>
                <span className="ml-2 font-mono text-xs text-muted-foreground">privora · console</span>
              </div>
              <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="hidden sm:inline">org: acme-research</span>
                <span className="flex items-center gap-1.5 text-primary">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> gateway online
                </span>
              </div>
            </div>

            <div className="grid lg:grid-cols-[200px_1fr]">
              {/* sidebar */}
              <aside className="hidden border-r border-border p-4 lg:block">
                <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Workspace
                </div>
                <nav className="space-y-1">
                  {TABS.map((t) => {
                    const TIcon = t.icon;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setTab(t.id)}
                        className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition-all ${
                          tab === t.id
                            ? 'bg-primary/15 text-primary'
                            : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                        }`}
                      >
                        <TIcon className="h-4 w-4" strokeWidth={1.5} />
                        {t.label}
                      </button>
                    );
                  })}
                </nav>
                <div className="mt-6 border-t border-border pt-4">
                  <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    <Bell className="h-3 w-3" /> Notifications
                  </div>
                  <div className="space-y-2">
                    {[
                      ['DraftAssist v2.0', 'bg-block'],
                      ['Translatr ambiguous', 'bg-review'],
                    ].map(([t, dot]) => (
                      <div key={t} className="flex items-center gap-2 border border-border bg-background/40 px-2.5 py-2">
                        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
                        <span className="truncate text-xs text-foreground/80">{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>

              {/* main content */}
              <div className="min-h-[520px] p-5 sm:p-7">
                {/* mobile tab switcher */}
                <div className="mb-5 flex gap-1 overflow-x-auto lg:hidden">
                  {TABS.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTab(t.id)}
                      className={`whitespace-nowrap px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] transition-all ${
                        tab === t.id ? 'bg-primary/20 text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {tab === 'overview' && <Overview />}
                    {tab === 'decisions' && <Decisions />}
                    {tab === 'audit' && <Audit />}
                    {tab === 'rules' && <Rules />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PanelTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-4 flex items-baseline justify-between">
      <h3 className="font-display text-lg font-semibold tracking-tight">{title}</h3>
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{sub}</span>
    </div>
  );
}

function Overview() {
  return (
    <div className="space-y-6">
      {/* stat row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {([
          { label: 'Connected services', val: '5', icon: Server, color: '' },
          { label: 'Policy changes (7d)', val: '3', icon: AlertTriangle, color: 'text-review' },
          { label: 'Open reviews', val: '2', icon: Clock, color: 'text-review' },
          { label: 'Block rate', val: '11.4%', icon: ShieldCheck, color: 'text-block' },
        ] as const).map(({ label, val, icon, color }) => {
          const Icon = icon;
          return (
            <div key={label} className="border border-border bg-background/40 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {label}
                </span>
                <Icon className={`h-3.5 w-3.5 ${color}`} strokeWidth={1.5} />
              </div>
              <div className="mt-2 font-display text-2xl text-foreground">{val}</div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* connected services */}
        <div className="border border-border bg-background/40 p-5">
          <PanelTitle title="Connected services" sub="5 monitored" />
          <div className="space-y-2">
            {SERVICES.map((s) => (
              <div key={s.name} className="flex items-center justify-between border border-border bg-background/40 px-3.5 py-2.5">
                <div className="min-w-0">
                  <div className="truncate text-sm text-foreground/90">{s.name}</div>
                  <div className="font-mono text-[10px] text-muted-foreground">terms {s.version}</div>
                </div>
                <span
                  className={`shrink-0 border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.15em] ${
                    s.tone === 'block'
                      ? 'border-block/40 bg-block/10 text-block'
                      : s.tone === 'review'
                      ? 'border-review/40 bg-review/10 text-review'
                      : 'border-allow/40 bg-allow/10 text-allow'
                  }`}
                >
                  {s.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* review-required notifications */}
        <div className="border border-border bg-background/40 p-5">
          <PanelTitle title="Review required" sub="2 pending" />
          <div className="space-y-3">
            {[
              {
                svc: 'Translatr API',
                reason: 'Ambiguous “service improvement” language in v3.1 §6',
                agent: 'translate-agent',
              },
              {
                svc: 'Inferno LLM',
                reason: 'Retention extended to 180 days; conflicts with 30-day rule',
                agent: 'draft-agent',
              },
            ].map((r) => (
              <div key={r.svc} className="border border-review/30 bg-review/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{r.svc}</span>
                  <StatePill state="REVIEW" size="sm" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{r.reason}</p>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  last request: {r.agent}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Decisions() {
  return (
    <div className="border border-border bg-background/40 p-5">
      <PanelTitle title="Recent gateway decisions" sub="last 30 min" />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <th className="py-2 pr-4 font-normal">Time</th>
              <th className="py-2 pr-4 font-normal">Agent</th>
              <th className="py-2 pr-4 font-normal">Destination</th>
              <th className="py-2 pr-4 font-normal">Data</th>
              <th className="py-2 font-normal">Decision</th>
            </tr>
          </thead>
          <tbody>
            {DECISIONS.map((d, i) => (
              <tr key={i} className="border-b border-border/50 last:border-0">
                <td className="py-3 pr-4 font-mono text-xs text-muted-foreground">{d.time}</td>
                <td className="py-3 pr-4 text-foreground/90">{d.agent}</td>
                <td className="py-3 pr-4 text-foreground/80">{d.dest}</td>
                <td className="py-3 pr-4 text-muted-foreground">{d.data}</td>
                <td className="py-3">
                  <StatePill state={d.state as any} size="sm" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Audit() {
  return (
    <div className="border border-border bg-background/40 p-5">
      <PanelTitle title="Audit timeline" sub="decision + policy history" />
      <div className="relative pl-6">
        <div className="absolute left-2 top-1 bottom-1 w-px bg-border" />
        {AUDIT.map((row, i) => (
          <div key={i} className="relative mb-5 last:mb-0">
            <span
              className={`absolute -left-[18px] top-1 h-2.5 w-2.5 rounded-full ${
                row.tone === 'block' ? 'bg-block' : 'bg-review'
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-xs text-muted-foreground">{row.t}</span>
              <span
                className={`text-sm ${
                  row.tone === 'block' ? 'text-block' : 'text-review'
                }`}
              >
                {row.c}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{row.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Rules() {
  return (
    <div className="border border-border bg-background/40 p-5">
      <PanelTitle title="Organisation policy rules" sub="4 active" />
      <div className="space-y-3">
        {RULES.map((r) => (
          <div key={r.id} className="flex items-start gap-4 border border-border bg-background/40 p-4">
            <span className="mt-0.5 font-mono text-xs text-muted-foreground">{r.id}</span>
            <div className="flex-1">
              <p className="text-sm leading-relaxed text-foreground/90">{r.text}</p>
              <div className="mt-2 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                <span>{r.matches} match(es) today</span>
                <ChevronRight className="h-3 w-3" />
              </div>
            </div>
            <CheckCircle2
              className={`h-4 w-4 ${
                r.tone === 'block' ? 'text-block' : r.tone === 'review' ? 'text-review' : 'text-allow'
              }`}
              strokeWidth={1.5}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
