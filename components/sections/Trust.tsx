'use client';

import { motion } from 'framer-motion';
import { Scale, Link2, ShieldHalf, FileClock, Info } from 'lucide-react';
import { SectionTag, Reveal } from '../site/primitives';

const PILLARS = [
  {
    icon: Scale,
    title: 'Decisions are policy-driven',
    desc: 'Every ALLOW, BLOCK or REVIEW is the output of a defined rule — never an opaque model judgement.',
  },
  {
    icon: Link2,
    title: 'Changed clauses link to source',
    desc: 'Each detected change points back to the exact text in the provider’s terms that triggered it.',
  },
  {
    icon: ShieldHalf,
    title: 'Sensitive transfers evaluated first',
    desc: 'Privora evaluates data-transfer requests before any information is forwarded through the gateway.',
  },
  {
    icon: FileClock,
    title: 'Recorded for accountability',
    desc: 'Decisions, policy versions and the reasons behind them are kept in a traceable audit trail.',
  },
];

export function Trust() {
  return (
    <section id="trust" className="relative w-full overflow-hidden bg-background-soft py-28 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[60vh] -translate-x-1/2 rounded-full bg-primary/8 blur-[130px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <SectionTag index="06">Trust & Transparency</SectionTag>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.02] tracking-tight text-balance">
            Privacy should be{' '}
            <span className="text-primary">auditable,</span> not assumed.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border/40 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-background-soft/80 p-7 transition-colors hover:bg-background"
              >
                <span className="flex h-11 w-11 items-center justify-center border border-primary/40 bg-primary/10 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <span className="absolute right-5 top-5 font-mono text-[10px] text-muted-foreground/50">
                  0{i + 1}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* scope clarification */}
        <Reveal delay={0.16}>
          <div className="mt-10 flex flex-col gap-4 border border-border bg-background/40 p-6 sm:flex-row sm:items-start sm:gap-6">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-review/40 bg-review/10">
              <Info className="h-4 w-4 text-review" strokeWidth={1.5} />
            </span>
            <div>
              <h3 className="font-display text-base font-semibold tracking-tight">
                What the gateway protects
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                Privora protects data transfers mediated through its MCP
                gateway. It does not intercept every possible data-sharing path
                an agent or service might use outside of it. Scope is explicit,
                and the audit trail reflects only transfers that passed through
                Privora.
              </p>
            </div>
          </div>
        </Reveal>

        {/* prototype disclaimer */}
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-3xl font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground/70">
            Privora is an interactive prototype. Demonstrations on this page use
            synthetic services, terms and rules. No live provider integrations,
            real customer data, certifications, or production deployments are
            represented.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default Trust;
