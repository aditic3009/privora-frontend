'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Server, FileCheck2, Lock, AlertCircle, Play, RotateCcw } from 'lucide-react';
import { Scene } from '../three/Scene';
import { EnforceGate, type Decision } from '../three/EnforceGate';
import { SectionTag, Reveal, StatePill } from '../site/primitives';

interface Scenario {
  id: string;
  label: string;
  data: 'Confidential' | 'Public';
  service: string;
  clause: string;
  rule: string;
  decision: Decision;
  reason: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'A',
    label: 'Confidential → training-enabled service',
    data: 'Confidential',
    service: 'DraftAssist Cloud',
    clause: '“May use submitted content to train AI services.”',
    rule: 'Confidential documents must never reach services that train on user content.',
    decision: 'block',
    reason: 'Destination terms include an AI-training clause that conflicts with the confidentiality rule.',
  },
  {
    id: 'B',
    label: 'Public → standard service',
    data: 'Public',
    service: 'Notion-like Workspace',
    clause: '“Does not use submitted content for model training.”',
    rule: 'Public data may be shared with services that do not train on user content.',
    decision: 'allow',
    reason: 'No conflicting clauses. Destination terms satisfy the organisation’s public-data policy.',
  },
  {
    id: 'C',
    label: 'Confidential → ambiguous terms',
    data: 'Confidential',
    service: 'Translatr API',
    clause: '“May use content for service improvement, subject to change.”',
    rule: 'Confidential documents must not reach services with ambiguous training language.',
    decision: 'review',
    reason: 'Terms contain ambiguous improvement language. A human reviewer should confirm intent before any transfer.',
  },
];

const DECISION_COPY: Record<Decision, { title: string; desc: string }> = {
  allow: { title: 'Transfer permitted', desc: 'Data is forwarded to the destination service.' },
  block: { title: 'Transfer stopped', desc: 'The gateway prevents data from reaching the service.' },
  review: { title: 'Human review needed', desc: 'Transfer is held pending a reviewer’s decision — not silently blocked.' },
};

export function Gateway() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [running, setRunning] = useState(true);
  const s = SCENARIOS[scenarioIdx];

  return (
    <section id="gateway" className="relative w-full overflow-hidden bg-background py-28 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-[140px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <SectionTag index="03">The Privora Gateway</SectionTag>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2rem,4.4vw,4rem)] font-semibold leading-[1.0] tracking-tight text-balance">
            Every data request passes through{' '}
            <span className="text-primary text-glow">one gate.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Watch a request travel from an AI agent toward an external service.
            Privora evaluates the data classification, the destination’s current
            terms, and your organisation’s rules — then returns a decision
            before anything is forwarded.
          </p>
        </Reveal>

        {/* main interactive stage */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* 3D stage */}
          <div className="lg:col-span-8">
            <div className="relative h-[440px] overflow-hidden border border-border bg-gradient-to-b from-background-soft to-background sm:h-[520px]">
              <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-30" />
              {/* corner annotations */}
              <div className="pointer-events-none absolute left-4 top-4 z-20 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Bot className="h-3 w-3 text-[#7dd3fc]" /> AI Agent
                </div>
              </div>
              <div className="pointer-events-none absolute right-4 top-4 z-20 text-right font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <div className="flex items-center justify-end gap-1.5">
                  External Service <Server className="h-3 w-3 text-[#e8c461]" />
                </div>
              </div>
              <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-[120px] font-mono text-[10px] uppercase tracking-[0.25em] text-primary/80">
                Privora Gateway
              </div>

              <Scene cameraPosition={[0, 1.4, 8.5]} className="absolute inset-0" variant="gate">
                <EnforceGate decision={s.decision} running={running} />
              </Scene>

              {/* decision banner overlay */}
              <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 -translate-x-1/2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={s.decision}
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.96 }}
                    transition={{ duration: 0.4 }}
                  >
                    <StatePill state={s.decision.toUpperCase() as any} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* play/pause */}
              <button
                onClick={() => setRunning((r) => !r)}
                className="absolute bottom-5 right-4 z-20 flex items-center gap-1.5 border border-border bg-background/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
              >
                {running ? <RotateCcw className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                {running ? 'Reset' : 'Run'}
              </button>
            </div>
          </div>

          {/* control + reasoning panel */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col gap-4">
              {/* scenario switcher */}
              <div className="border border-border bg-background-soft/60 p-4">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Scenario
                </div>
                <div className="space-y-2">
                  {SCENARIOS.map((sc, i) => (
                    <button
                      key={sc.id}
                      onClick={() => setScenarioIdx(i)}
                      className={`flex w-full items-start gap-3 border px-3 py-2.5 text-left transition-all ${
                        i === scenarioIdx
                          ? 'border-primary/50 bg-primary/10'
                          : 'border-border hover:border-primary/30 hover:bg-secondary/40'
                      }`}
                    >
                      <span className={`mt-0.5 font-mono text-xs ${i === scenarioIdx ? 'text-primary' : 'text-muted-foreground'}`}>
                        {sc.id}
                      </span>
                      <span className="text-xs leading-snug text-foreground/90">{sc.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* evaluation breakdown */}
              <div className="flex-1 border border-border bg-background-soft/60 p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scenarioIdx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <Row icon={<Lock className="h-3.5 w-3.5" />} label="Data classification" value={s.data} />
                    <Row icon={<Server className="h-3.5 w-3.5" />} label="Destination" value={s.service} />
                    <Row icon={<FileCheck2 className="h-3.5 w-3.5" />} label="Active clause" value={s.clause} valueClass="italic" />
                    <Row icon={<AlertCircle className="h-3.5 w-3.5" />} label="Org rule" value={s.rule} />

                    <div className="border-t border-border pt-4">
                      <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        Decision
                      </div>
                      <StatePill state={s.decision.toUpperCase() as any} size="sm" />
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                        {DECISION_COPY[s.decision].title}. {s.reason}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Simulated demonstration — synthetic services, terms and rules
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Row({
  icon,
  label,
  value,
  valueClass = '',
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className={`mt-1 text-sm text-foreground/90 ${valueClass}`}>{value}</div>
    </div>
  );
}

export default Gateway;
