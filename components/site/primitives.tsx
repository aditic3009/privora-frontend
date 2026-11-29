'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

/** Small uppercase mono label used across sections */
export function SectionTag({
  index,
  children,
}: {
  index: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-primary/80">
      <span className="text-muted-foreground">{index}</span>
      <span className="h-px w-8 bg-primary/40" />
      <span>{children}</span>
    </div>
  );
}

/** Reveal-on-scroll wrapper */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-12% 0px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Decision state pill — ALLOW / BLOCK / REVIEW */
const STATE_STYLES: Record<string, { label: string; cls: string; dot: string }> = {
  ALLOW: {
    label: 'ALLOW',
    cls: 'text-allow border-allow/40 bg-allow/10',
    dot: 'bg-allow',
  },
  BLOCK: {
    label: 'BLOCK',
    cls: 'text-block border-block/40 bg-block/10',
    dot: 'bg-block',
  },
  REVIEW: {
    label: 'REVIEW REQUIRED',
    cls: 'text-review border-review/40 bg-review/10',
    dot: 'bg-review',
  },
};

export function StatePill({ state, size = 'md' }: { state: keyof typeof STATE_STYLES; size?: 'sm' | 'md' }) {
  const s = STATE_STYLES[state];
  return (
    <span
      className={`inline-flex items-center gap-2 border font-mono uppercase tracking-[0.18em] ${s.cls} ${
        size === 'sm' ? 'px-2 py-0.5 text-[9px]' : 'px-3 py-1 text-[10px]'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot} animate-pulse`} />
      {s.label}
    </span>
  );
}
