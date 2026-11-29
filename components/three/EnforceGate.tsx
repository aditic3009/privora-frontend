'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type Decision = 'allow' | 'block' | 'review';

const DECISION_COLOR: Record<Decision, string> = {
  allow: '#2bd977',
  block: '#ff4d5e',
  review: '#f5b14a',
};

/**
 * EnforceGate — a 3D gateway ring through which a data sphere travels.
 * `decision` controls the ring colour and whether the sphere passes,
 * is stopped, or pauses. Drives the centrepiece interactive demo.
 */
export function EnforceGate({
  decision = 'allow',
  running = true,
}: {
  decision?: Decision;
  running?: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const sphere = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const progress = useRef(0);
  const phase = useRef<'travel' | 'decided'>('travel');

  const color = DECISION_COLOR[decision];
  const target = new THREE.Color(color);

  useFrame((_, delta) => {
    if (!group.current || !sphere.current || !ring.current) return;
    group.current.rotation.y += delta * 0.08;

    // ease ring colour toward decision
    const mat = ring.current.material as THREE.MeshStandardMaterial;
    mat.emissive.lerp(target, 0.08);
    if (innerRing.current) {
      const imat = innerRing.current.material as THREE.MeshBasicMaterial;
      imat.color.lerp(target, 0.08);
    }

    // pulsing ring scale
    const t = performance.now() / 1000;
    const pulse = 1 + Math.sin(t * 3) * 0.04;
    ring.current.scale.setScalar(pulse);
    if (innerRing.current) innerRing.current.scale.setScalar(pulse * 1.06);

    if (running && phase.current === 'travel') {
      progress.current += delta * 0.32;
      if (decision === 'block' && progress.current >= 0.52) {
        phase.current = 'decided';
      }
      if (decision === 'review' && progress.current >= 0.5) {
        // hold at gate, oscillate slightly
        progress.current = 0.5 + Math.sin(t * 4) * 0.012;
        if (progress.current > 0.6) phase.current = 'decided';
      }
      if (progress.current >= 1) {
        progress.current = 0;
        phase.current = 'travel';
      }
    }

    // sphere travels along x: -3.2 -> 3.2
    const x = THREE.MathUtils.lerp(-3.2, 3.2, progress.current);
    sphere.current.position.x = x;
    // gentle vertical float
    sphere.current.position.y = Math.sin(t * 1.4) * 0.15;
    // face direction
    const sm = sphere.current.material as THREE.MeshStandardMaterial;
    sm.emissive.lerp(target, 0.05);

    // opacity drop after passing for block
    if (decision === 'block' && phase.current === 'decided') {
      sm.transparent = true;
      sm.opacity = Math.max(0, sm.opacity - delta * 1.2);
    } else {
      sm.transparent = true;
      sm.opacity = THREE.MathUtils.lerp(sm.opacity, 1, 0.1);
    }
  });

  const ringGeo = useMemo(() => new THREE.TorusGeometry(1.2, 0.05, 24, 120), []);

  return (
    <group ref={group}>
      {/* Agent side marker (left) */}
      <mesh position={[-3.4, 0, 0]}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color="#7dd3fc"
          emissive="#7dd3fc"
          emissiveIntensity={0.9}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>
      {/* Service side marker (right) */}
      <mesh position={[3.4, 0, 0]}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color="#e8c461"
          emissive="#e8c461"
          emissiveIntensity={0.7}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Data sphere */}
      <mesh ref={sphere} position={[-3.2, 0, 0]}>
        <sphereGeometry args={[0.34, 32, 32]} />
        <meshStandardMaterial
          color="#1ce8b5"
          emissive="#0d4d3c"
          emissiveIntensity={1.2}
          roughness={0.25}
          metalness={0.85}
          transparent
          opacity={1}
        />
      </mesh>

      {/* Enforcement ring */}
      <mesh ref={ring} geometry={ringGeo} rotation={[0, Math.PI / 2, 0]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.8}
          roughness={0.2}
          metalness={0.6}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh ref={innerRing} geometry={ringGeo} rotation={[0, Math.PI / 2, 0]} scale={1.08}>
        <meshBasicMaterial color={color} transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>

      {/* ground trace line */}
      <mesh position={[0, -0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 0.02]} />
        <meshBasicMaterial color="#1ce8b5" transparent opacity={0.18} />
      </mesh>

      <ambientLight intensity={0.45} />
      <pointLight position={[0, 0, 2]} intensity={3} color={color} />
      <pointLight position={[-4, 2, 2]} intensity={0.8} color="#7dd3fc" />
      <pointLight position={[4, -2, 2]} intensity={0.8} color="#e8c461" />
    </group>
  );
}

export default EnforceGate;
