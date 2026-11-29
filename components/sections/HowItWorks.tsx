'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  ScanSearch,
  Scale,
  Bot,
  ShieldCheck,
  GitBranch,
  ClipboardList,
  ChevronRight,
} from 'lucide-react';
import { SectionTag, Reveal } from '../site/primitives';

const STEPS = [
  {
    icon: Eye,
    title: 'Terms monitored',
    short: 'Policy Watch',
    desc: 'Privora continuously monitors and versions the terms of every connected service. Each revision is archived and timestamped.',
    detail: 'A diffable history of every provider’s T&C — so nothing changes silently.',
  },
  {
    icon: ScanSearch,
    title: 'Clause changes detected',
    short: 'Clause Intelligence',
    desc: 'Changed clauses are classified by category — data retention, third-party sharing, and AI-training usage.',
    detail: 'Only the clauses that matter for privacy get flagged for evaluation.',
  },
  {
    icon: Scale,
    title: 'Compared to your policies',
    short: 'Policy Intelligence',
    desc: 'Detected changes are matched against the organisation’s defined privacy rules to determine relevance and severity.',
    detail: 'A training clause isn’t just a change — it’s a trigger for your “no AI training” rule.',
  },
  {
    icon: Bot,
    title: 'Agent makes a request',
    short: 'MCP Tool Call',
    desc: 'An AI agent issues an MCP tool request that would forward data to an external service through the gateway.',
    detail: 'The request carries metadata: data classification, destination, and intended tool.',
  },
  {
    icon: ShieldCheck,
    title: 'Gateway evaluates',
    short: 'Runtime Enforcement',
    desc: 'Before any data is forwarded, Privora evaluates the request against the current terms and applicable policies.',
    detail: 'Classification × destination terms × org rules → a real-time access decision.',
  },
  {
    icon: GitBranch,
    title: 'Decision returned',
    short: 'Allow / Block / Review',
    desc: 'The gateway returns one of three states: ALLOW, BLOCK, or REVIEW REQUIRED — and only forwards data on ALLOW.',
    detail: 'REVIEW REQUIRED means a human should decide — the transfer is not silently blocked.',
  },
  {
    icon: ClipboardList,
    title: 'Recorded in audit trail',
    short: 'Accountability',
    desc: 'Every decision, the policy version that produced it, and the clause that triggered it are recorded for accountability.',
    detail: 'A complete, traceable chain from clause change to access decision.',
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];
  const Icon = step.icon;

  return (
    <section id="how" className="relative w-full overflow-hidden bg-background-soft py-28 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute left-0 top-1/2 h-[50vh] w-[30vh] rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <SectionTag index="02">How Privora Works</SectionTag>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.02] tracking-tight text-balance">
            From a quiet clause change to an enforced decision —{' '}
            <span className="text-primary">in one chain.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* left — vertical interactive stepper */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* progress rail */}
              <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border" />
              <motion.div
                className="absolute left-[19px] top-2 w-px bg-primary"
                animate={{ height: `${((active + 1) / STEPS.length) * 100}%` }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top' }}
              />
              <div className="space-y-1">
                {STEPS.map((s, i) => {
                  const SIcon = s.icon;
                  const isActive = i === active;
                  const isDone = i < active;
                  return (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      className="group relative flex w-full items-center gap-4 py-3 text-left"
                    >
                      <span
                        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center border transition-all duration-300 ${
                          isActive
                            ? 'border-primary bg-primary text-primary-foreground'
                            : isDone
                            ? 'border-primary/40 bg-primary/10 text-primary'
                            : 'border-border bg-background text-muted-foreground group-hover:border-primary/40'
                        }`}
                      >
                        <SIcon className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`font-display text-base transition-colors ${
                            isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground/80'
                          }`}
                        >
                          {s.title}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                          {s.short}
                        </div>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 transition-all ${
                          isActive ? 'text-primary opacity-100' : 'opacity-0 group-hover:opacity-40'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* right — active step detail panel */}
          <div className="lg:col-span-7">
            <div className="relative min-h-[420px] border border-border bg-background/60 p-8 backdrop-blur-sm lg:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center border border-primary/40 bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary/80">
                        Step {String(active + 1).padStart(2, '0')} / 07
                      </div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-7 max-w-lg text-pretty leading-relaxed text-foreground/90">
                    {step.desc}
                  </p>

                  <div className="mt-8 border-l-2 border-primary/40 bg-secondary/40 px-5 py-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Why it matters
                    </div>
                    <p className="mt-1.5 text-sm italic leading-relaxed text-muted-foreground">
                      {step.detail}
                    </p>
                  </div>

                  {/* mini flow indicator */}
                  <div className="mt-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                    {STEPS.map((_, i) => (
                      <span
                        key={i}
                        className={`h-1 transition-all duration-300 ${
                          i === active ? 'w-8 bg-primary' : i < active ? 'w-4 bg-primary/40' : 'w-4 bg-border'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* auto-advance hint */}
            <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span>Click a step to explore the chain</span>
              <button
                onClick={() => setActive((p) => (p + 1) % STEPS.length)}
                className="flex items-center gap-1.5 text-primary/80 transition-colors hover:text-primary"
              >
                Next
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
