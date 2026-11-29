'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Shield } from 'lucide-react';
import { Reveal } from '../site/primitives';
import { Scene } from '../three/Scene';
import { PrivoraBoundary } from '../three/PrivoraBoundary';

export function FinalCTA() {
  return (
    <section id="cta" className="relative w-full overflow-hidden bg-background">
      {/* 3D boundary behind the CTA */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <Scene cameraPosition={[0, 0, 8]} className="absolute inset-0" variant="boundary">
          <PrivoraBoundary />
        </Scene>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-aurora opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade-b opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[50vh] w-[50vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-32 lg:px-10 lg:py-48">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <div className="mb-7 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-primary/80">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              Privora
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5.2rem)] font-semibold leading-[0.98] tracking-tight text-balance">
              Make privacy an{' '}
              <span className="text-primary text-glow">active part</span> of
              every AI interaction.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-7 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Privacy policies should not just be read. They should actively
              control what AI agents are allowed to share.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#top"
                className="group inline-flex items-center gap-2 bg-primary px-7 py-4 font-medium text-primary-foreground transition-all hover:shadow-[0_0_50px_-6px] hover:shadow-primary/70"
              >
                Explore Privora
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#dashboard"
                className="inline-flex items-center gap-2 border border-border bg-secondary/40 px-7 py-4 font-medium text-foreground backdrop-blur-sm transition-all hover:border-primary/40"
              >
                View the dashboard
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* footer */}
      <footer className="relative border-t border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-[1400px] px-6 py-14 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <a href="#top" className="flex items-center gap-2.5">
                <Shield className="h-6 w-6 text-primary" strokeWidth={1.5} />
                <span className="font-display text-lg font-semibold tracking-tight">PRIVORA</span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                A T&amp;C-aware MCP privacy firewall. From changing privacy terms
                to enforceable AI-agent data-sharing rules.
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
                Interactive prototype · synthetic data
              </p>
            </div>

            <FooterCol
              title="Platform"
              links={[
                ['How it works', '#how'],
                ['The Gateway', '#gateway'],
                ['Capabilities', '#capabilities'],
                ['Dashboard', '#dashboard'],
              ]}
            />
            <FooterCol
              title="Principles"
              links={[
                ['Trust & Transparency', '#trust'],
                ['Policy-driven decisions', '#trust'],
                ['Auditability', '#trust'],
              ]}
            />
            <FooterCol
              title="Explore"
              links={[
                ['The Problem', '#problem'],
                ['Explore Privora', '#cta'],
                ['Back to top', '#top'],
              ]}
            />
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
              © 2026 Privora — concept prototype. All data shown is synthetic.
            </p>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-allow" />
              gateway: simulated · online
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {title}
      </div>
      <ul className="space-y-2.5">
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-sm text-foreground/80 transition-colors hover:text-primary"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FinalCTA;
