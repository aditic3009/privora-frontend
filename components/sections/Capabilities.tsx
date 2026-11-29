'use client';

import { motion } from 'framer-motion';
import { Eye, ScanLine, ShieldCheck, ClipboardList, ArrowUpRight } from 'lucide-react';
import { SectionTag, Reveal } from '../site/primitives';
import { Scene } from '../three/Scene';
import { MCPNetwork } from '../three/MCPNetwork';

export function Capabilities() {
  return (
    <section id="capabilities" className="relative w-full overflow-hidden bg-background-soft py-28 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <SectionTag index="04">Core Capabilities</SectionTag>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.02] tracking-tight text-balance">
            Four layers, one privacy posture.
          </h2>
        </Reveal>

        {/* Feature 1 — Policy Watch (wide, with MCP network 3D) */}
        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <FeatureHeader
              index="01"
              icon={Eye}
              title="Policy Watch"
              tag="MONITOR"
              desc="Privora versions the terms of every connected service. Each revision is archived, diffed and timestamped — so a quiet update never goes unnoticed."
            />
            <div className="mt-6 space-y-2 font-mono text-xs">
              {['Notion-like Workspace', 'DraftAssist Cloud', 'Translatr API', 'StorageBin'].map((s) => (
                <div key={s} className="flex items-center justify-between border border-border bg-background/40 px-4 py-2.5">
                  <span className="text-foreground/80">{s}</span>
                  <span className="flex items-center gap-1.5 text-allow">
                    <span className="h-1.5 w-1.5 rounded-full bg-allow animate-pulse" /> watched
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="relative h-[360px] overflow-hidden border border-border bg-background/40 sm:h-[420px]">
              <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-25" />
              <Scene cameraPosition={[0, 1.2, 9]} className="absolute inset-0" variant="network">
                <MCPNetwork />
              </Scene>
              <div className="pointer-events-none absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Agent ↔ Gateway ↔ Service topology
              </div>
            </div>
          </Reveal>
        </div>

        {/* Feature 2 + 3 — side by side, distinct treatments */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Clause Intelligence — diff treatment */}
          <Reveal>
            <div className="group relative h-full overflow-hidden border border-border bg-background/50 p-8 transition-colors hover:border-primary/30">
              <FeatureHeader
                index="02"
                icon={ScanLine}
                title="Clause Intelligence"
                tag="DETECT"
                desc="Changed clauses are classified by category — retention, sharing, AI training — and linked to their exact source text."
                compact
              />
              <div className="mt-6 font-mono text-xs">
                <div className="border border-border bg-background/60">
                  <div className="flex items-center justify-between border-b border-border px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    <span>diff: terms_v1 → v2</span>
                    <span className="text-review">+ AI TRAINING</span>
                  </div>
                  <div className="space-y-1 px-4 py-3">
                    <div className="flex gap-3 text-block">
                      <span>-</span>
                      <span className="line-through text-muted-foreground">We do not train on submitted content.</span>
                    </div>
                    <div className="flex gap-3 text-allow">
                      <span>+</span>
                      <span>We may use submitted content to train AI services.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Runtime Enforcement — decision treatment */}
          <Reveal delay={0.1}>
            <div className="group relative h-full overflow-hidden border border-border bg-background/50 p-8 transition-colors hover:border-primary/30">
              <FeatureHeader
                index="03"
                icon={ShieldCheck}
                title="Runtime Enforcement"
                tag="ENFORCE"
                desc="Before any data is forwarded, the gateway evaluates classification × destination terms × your rules — returning a real-time access decision."
                compact
              />
              <div className="mt-6 grid grid-cols-3 gap-2">
                <div className="border border-allow/30 bg-allow/5 px-3 py-4 text-center">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-allow">ALLOW</div>
                  <div className="mt-1 font-display text-2xl text-foreground">2,418</div>
                </div>
                <div className="border border-block/30 bg-block/5 px-3 py-4 text-center">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-block">BLOCK</div>
                  <div className="mt-1 font-display text-2xl text-foreground">312</div>
                </div>
                <div className="border border-review/30 bg-review/5 px-3 py-4 text-center">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-review">REVIEW</div>
                  <div className="mt-1 font-display text-2xl text-foreground">147</div>
                </div>
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                30-day window · synthetic sample data
              </p>
            </div>
          </Reveal>
        </div>

        {/* Feature 4 — Audit & Accountability — full-width timeline treatment */}
        <Reveal delay={0.08}>
          <div className="mt-6 overflow-hidden border border-border bg-background/50 p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <FeatureHeader
                  index="04"
                  icon={ClipboardList}
                  title="Audit & Accountability"
                  tag="RECORD"
                  desc="Every decision is recorded with the policy version and the clause that produced it — a traceable chain from change to outcome."
                  compact
                />
                <a
                  href="#dashboard"
                  className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-primary/80 transition-colors hover:text-primary"
                >
                  See the audit timeline <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="lg:col-span-8">
                <div className="relative pl-6">
                  <div className="absolute left-2 top-1 bottom-1 w-px bg-border" />
                  {[
                    { t: '14:32:07', c: 'AI-training clause detected on DraftAssist Cloud v2.0', k: 'detect' },
                    { t: '14:32:09', c: 'Org rule “no-training” matched to changed clause', k: 'match' },
                    { t: '14:33:41', c: 'Agent request BLOCKED — confidential → DraftAssist', k: 'block' },
                    { t: '14:34:02', c: 'Decision + reasoning written to audit trail', k: 'record' },
                  ].map((row, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="relative mb-5 last:mb-0"
                    >
                      <span
                        className={`absolute -left-[18px] top-1 h-2.5 w-2.5 rounded-full ${
                          row.k === 'block'
                            ? 'bg-block'
                            : row.k === 'detect'
                            ? 'bg-review'
                            : 'bg-primary'
                        }`}
                      />
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-muted-foreground">{row.t}</span>
                        <span
                          className={`text-sm ${
                            row.k === 'block' ? 'text-block' : row.k === 'detect' ? 'text-review' : 'text-foreground/90'
                          }`}
                        >
                          {row.c}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FeatureHeader({
  index,
  icon: Icon,
  title,
  tag,
  desc,
  compact = false,
}: {
  index: string;
  icon: any;
  title: string;
  tag: string;
  desc: string;
  compact?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center border border-primary/40 bg-primary/10">
          <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {index} · {tag}
        </span>
      </div>
      <h3 className={`mt-5 font-display font-semibold tracking-tight ${compact ? 'text-2xl' : 'text-3xl'}`}>
        {title}
      </h3>
      <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}

export default Capabilities;
