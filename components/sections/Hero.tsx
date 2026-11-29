'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Scene } from '../three/Scene';
import { PrivoraBoundary } from '../three/PrivoraBoundary';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative min-h-screen w-full overflow-hidden bg-background"
    >
      {/* atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-aurora" />
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade-b opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      {/* 3D boundary structure — centred, behind text composition */}
      <motion.div
        style={{ opacity, scale }}
        className="absolute inset-0 z-10"
      >
        <Scene cameraPosition={[0, 0, 7.5]} className="absolute inset-0" variant="boundary">
          <PrivoraBoundary />
        </Scene>
      </motion.div>

      {/* editorial text composition — asymmetric, layered */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-20 mx-auto flex min-h-screen max-w-[1400px] flex-col justify-between px-6 pt-32 pb-10 lg:px-10"
      >
        {/* top annotation row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
        >
          <span>MCP / Privacy / Firewall</span>
          <span className="hidden sm:inline">51.5074° N, 0.1278° W</span>
          <span>Prototype — Synthetic Data</span>
        </motion.div>

        {/* main headline block */}
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary/90">
              Privora — T&amp;C-Aware MCP Privacy Firewall
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.6rem,7vw,6.4rem)] font-semibold leading-[0.95] tracking-tight text-balance">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Your AI agents
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.66, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              move data.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.82, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              <span className="text-primary text-glow">Privora</span> decides
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.98, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="block italic text-muted-foreground"
            >
              where it goes.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            A policy-aware MCP privacy firewall that connects changing service
            terms to real-time data-sharing decisions — so a clause change never
            silently becomes a violation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#how"
              className="group inline-flex items-center gap-2 bg-primary px-6 py-3.5 font-medium text-primary-foreground transition-all hover:shadow-[0_0_40px_-6px] hover:shadow-primary/60"
            >
              Explore the Platform
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#gateway"
              className="group inline-flex items-center gap-2 border border-border bg-secondary/40 px-6 py-3.5 font-medium text-foreground backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-secondary/60"
            >
              See How It Works
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </a>
          </motion.div>
        </div>

        {/* bottom stat / ticker row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-border/60 bg-border/40 font-mono text-xs sm:grid-cols-4"
        >
          {[
            ['ALLOW', '2,418'],
            ['BLOCK', '312'],
            ['REVIEW', '147'],
            ['POLICY DIFFS', '89'],
          ].map(([label, val]) => (
            <div key={label} className="bg-background-soft/80 px-5 py-4 backdrop-blur">
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {label}
              </div>
              <div className="mt-1 font-display text-2xl text-foreground">{val}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
