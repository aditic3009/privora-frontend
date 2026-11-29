'use client';

import { Suspense, useEffect, useState, Component } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';

interface SceneProps {
  children: React.ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  variant?: 'boundary' | 'network' | 'gate';
}

function hasWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/** Animated fallback shown when WebGL is unavailable */
function Fallback({ variant = 'boundary' }: { variant?: SceneProps['variant'] }) {
  if (variant === 'network') return <NetworkFallback />;
  if (variant === 'gate') return <GateFallback />;
  return <BoundaryFallback />;
}

/** Boundary fallback — concentric rotating rings + luminous core */
function BoundaryFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20" />
      <div className="absolute h-[40vh] w-[40vh] rounded-full bg-primary/10 blur-[100px]" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute h-[320px] w-[320px] rounded-full border border-primary/30"
        style={{ borderStyle: 'dashed' }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="absolute h-[240px] w-[240px] rounded-full border border-primary/40"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute h-[170px] w-[170px] rounded-full border border-primary/50"
        style={{ borderStyle: 'dotted' }}
      />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-24 w-24 rounded-full bg-primary/80 blur-[20px]"
      />
      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-16 w-16 rounded-full bg-primary shadow-[0_0_60px] shadow-primary/60"
      />
    </div>
  );
}

/** Network fallback — animated nodes + pulsing connections */
function NetworkFallback() {
  const leftNodes = [
    { top: '20%', label: 'agent' },
    { top: '48%', label: 'agent' },
    { top: '74%', label: 'agent' },
  ];
  const rightNodes = [
    { top: '22%', label: 'service' },
    { top: '50%', label: 'service' },
    { top: '76%', label: 'service' },
  ];
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20" />
      {/* gateway center */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], boxShadow: ['0 0 30px hsl(168 84% 52% / 0.4)', '0 0 60px hsl(168 84% 52% / 0.7)', '0 0 30px hsl(168 84% 52% / 0.4)'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/90"
      />
      {/* connection lines via SVG */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {leftNodes.map((n, i) => (
          <motion.line
            key={`l${i}`}
            x1="14%" y1={n.top} x2="50%" y2="50%"
            stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.4"
            animate={{ strokeOpacity: [0.15, 0.5, 0.15] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
        {rightNodes.map((n, i) => (
          <motion.line
            key={`r${i}`}
            x1="50%" y1="50%" x2="86%" y2={n.top}
            stroke="#1ce8b5" strokeWidth="1" strokeOpacity="0.4"
            animate={{ strokeOpacity: [0.15, 0.5, 0.15] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 + 0.4 }}
          />
        ))}
      </svg>
      {/* nodes */}
      {leftNodes.map((n, i) => (
        <div key={`ln${i}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: '14%', top: n.top }}>
          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }} className="h-4 w-4 rounded-full bg-[#7dd3fc] shadow-[0_0_20px] shadow-[#7dd3fc]/60" />
        </div>
      ))}
      {rightNodes.map((n, i) => (
        <div key={`rn${i}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: '86%', top: n.top }}>
          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 + 0.5 }} className="h-4 w-4 rounded-full bg-[#e8c461] shadow-[0_0_20px] shadow-[#e8c461]/60" />
        </div>
      ))}
    </div>
  );
}

/** Gate fallback — a data sphere approaching a gate ring */
function GateFallback() {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20" />
      {/* agent marker */}
      <div className="absolute left-[10%] flex flex-col items-center gap-1">
        <div className="h-6 w-6 rotate-45 bg-[#7dd3fc]/80 shadow-[0_0_20px] shadow-[#7dd3fc]/50" />
        <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">agent</span>
      </div>
      {/* service marker */}
      <div className="absolute right-[10%] flex flex-col items-center gap-1">
        <div className="h-6 w-6 rotate-45 bg-[#e8c461]/80 shadow-[0_0_20px] shadow-[#e8c461]/50" />
        <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">service</span>
      </div>
      {/* gate ring */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ scale: [1, 1.06, 1], boxShadow: ['0 0 30px hsl(168 84% 52% / 0.5)', '0 0 55px hsl(168 84% 52% / 0.8)', '0 0 30px hsl(168 84% 52% / 0.5)'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="h-28 w-28 rounded-full border-2 border-primary"
        />
      </div>
      {/* travelling data sphere */}
      <motion.div
        animate={{ left: ['14%', '50%', '86%'], opacity: [1, 1, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', times: [0, 0.5, 1] }}
        className="absolute top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_30px] shadow-primary/70"
      />
      {/* trace line */}
      <div className="absolute left-[14%] right-[14%] top-1/2 h-px -translate-y-1/2 bg-primary/20" />
    </div>
  );
}

/** Error boundary so a render crash never takes down the page */
class SceneErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <>{this.props.fallback}</>;
    return this.props.children;
  }
}

/**
 * Scene — shared R3F canvas wrapper. Detects WebGL support and
 * renders an animated CSS/SVG fallback when unavailable so the page
 * never crashes in environments without GPU access.
 */
export function Scene({
  children,
  className,
  cameraPosition = [0, 0, 7],
  fov = 45,
  variant = 'boundary',
}: SceneProps) {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setSupported(hasWebGL());
  }, []);

  const fallback = <Fallback variant={variant} />;

  return (
    <div className={className} style={{ width: '100%', height: '100%' }}>
      {supported === null ? (
        // pre-hydration / measuring: render nothing visible yet
        <div className="h-full w-full" />
      ) : supported ? (
        <SceneErrorBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            camera={{ position: cameraPosition, fov }}
            style={{ background: 'transparent' }}
          >
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        </SceneErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

export default Scene;
