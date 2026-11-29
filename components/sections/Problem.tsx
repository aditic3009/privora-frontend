'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, AlertTriangle, ArrowRight, GitCompare } from 'lucide-react';
import { SectionTag, Reveal } from '../site/primitives';

const CLAUSES_BEFORE = [
  { text: 'We do not use submitted content to train our models.', flag: false },
  { text: 'Data is retained for 30 days after deletion.', flag: false },
  { text: 'Content is not shared with third parties.', flag: false },
];

const CLAUSES_AFTER = [
  { text: 'We may use submitted content to improve and train our AI services.', flag: true, tag: 'AI TRAINING' },
  { text: 'Data is retained for 30 days after deletion.', flag: false },
  { text: 'Content may be shared with affiliated partners for service improvement.', flag: true, tag: 'SHARING' },
];

export function Problem() {
  const [mode, setMode] = useState<'before' | 'after'>('before');
  const clauses = mode === 'before' ? CLAUSES_BEFORE : CLAUSES_AFTER;

  return (
    <section id="problem" className="relative w-full overflow-hidden bg-background py-28 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-30" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[40vh] w-[40vh] rounded-full bg-block/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <SectionTag index="01">The Problem</SectionTag>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* left — headline + narrative */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.02] tracking-tight text-balance">
                Your privacy rules can change.
                <span className="block text-muted-foreground">
                  Your AI agents might not know.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-md text-pretty leading-relaxed text-muted-foreground">
                External services update their data-use terms all the time. AI
                agents connected through MCP keep talking to them — and keep
                forwarding data — as if nothing changed. A clause that quietly
                permits AI training can turn a routine transfer into a policy
                violation.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 space-y-4">
                {[
                  ['Terms change', 'A service updates retention, sharing or training clauses.'],
                  ['Agents don’t notice', 'MCP tool calls continue forwarding data as before.'],
                  ['Rules are broken', 'A transfer that was fine yesterday now violates policy.'],
                ].map(([t, d], i) => (
                  <div key={t} className="flex gap-4">
                    <span className="mt-1 font-mono text-xs text-block">
                      {(i + 1).toString().padStart(2, '0')}
                    </span>
                    <div>
                      <div className="font-medium text-foreground">{t}</div>
                      <div className="text-sm text-muted-foreground">{d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* right — interactive terms comparison */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="border border-border bg-background-soft/60 backdrop-blur-sm">
                {/* header */}
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    <FileText className="h-3.5 w-3.5" />
                    service_terms.md
                  </div>
                  <div className="flex items-center gap-1 rounded-sm border border-border p-0.5">
                    {(['before', 'after'] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => setMode(m)}
                        className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] transition-all ${
                          mode === m
                            ? 'bg-primary/20 text-primary'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {m === 'before' ? 'v1.0 — Before' : 'v2.0 — After'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* clause list */}
                <div className="relative min-h-[280px] px-5 py-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={mode}
                      initial={{ opacity: 0, x: mode === 'before' ? -20 : 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: mode === 'before' ? 20 : -20 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-3"
                    >
                      {clauses.map((c, i) => (
                        <div
                          key={i}
                          className={`relative border-l-2 px-4 py-3.5 ${
                            c.flag
                              ? 'border-block bg-block/5'
                              : 'border-border bg-secondary/30'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p
                              className={`text-sm leading-relaxed ${
                                c.flag ? 'text-foreground' : 'text-muted-foreground'
                              }`}
                            >
                              {c.text}
                            </p>
                            {c.flag && (c as any).tag && (
                              <span className="shrink-0 border border-block/40 bg-block/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.15em] text-block">
                                {(c as any).tag}
                              </span>
                            )}
                          </div>
                          {c.flag && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.2 }}
                              className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-block"
                            >
                              <AlertTriangle className="h-3 w-3" />
                              Clause changed — policy relevance detected
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* footer consequence */}
                <div className="border-t border-border px-5 py-4">
                  <AnimatePresence mode="wait">
                    {mode === 'before' ? (
                      <motion.div
                        key="ok"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 font-mono text-xs text-allow"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-allow" />
                        Confidential transfer: ALLOWED under v1.0 terms
                      </motion.div>
                    ) : (
                      <motion.div
                        key="bad"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 font-mono text-xs text-block"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-block" />
                        Same transfer now VIOLATES org policy under v2.0 terms
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <GitCompare className="h-3 w-3" />
                Simulated demonstration — synthetic terms, not a live provider
                <ArrowRight className="h-3 w-3 text-primary" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Problem;
