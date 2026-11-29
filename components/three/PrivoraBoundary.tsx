'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * PrivoraBoundary — a three-dimensional protective lattice structure
 * representing Privora's role as a gateway between AI agents and services.
 * Rotates slowly and responds subtly to pointer movement.
 */
export function PrivoraBoundary() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  // Icosahedron wireframe shell
  const shellGeo = useMemo(() => new THREE.IcosahedronGeometry(2.2, 2), []);
  const coreGeo = useMemo(() => new THREE.IcosahedronGeometry(0.9, 1), []);
  const ringGeo = useMemo(() => new THREE.TorusGeometry(3.1, 0.012, 16, 120), []);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.y * 0.25,
      0.04,
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      pointer.x * -0.18,
      0.04,
    );
    if (inner.current) {
      const t = state.clock.elapsedTime;
      inner.current.rotation.x = t * 0.4;
      inner.current.rotation.y = t * 0.6;
      const s = 1 + Math.sin(t * 1.5) * 0.05;
      inner.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group}>
      {/* Wireframe lattice shell */}
      <mesh geometry={shellGeo}>
        <meshBasicMaterial
          color={new THREE.Color('#1ce8b5')}
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>
      {/* Solid translucent inner shell */}
      <mesh geometry={shellGeo} scale={0.98}>
        <meshStandardMaterial
          color={new THREE.Color('#0a1f1a')}
          transparent
          opacity={0.55}
          roughness={0.4}
          metalness={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Luminous core — the protected data */}
      <mesh ref={inner} geometry={coreGeo}>
        <meshStandardMaterial
          color={new THREE.Color('#1ce8b5')}
          emissive={new THREE.Color('#0d4d3c')}
          emissiveIntensity={1.4}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>
      {/* Core halo */}
      <mesh geometry={coreGeo} scale={1.45}>
        <meshBasicMaterial
          color={new THREE.Color('#1ce8b5')}
          transparent
          opacity={0.06}
        />
      </mesh>

      {/* Orbiting rings */}
      <mesh geometry={ringGeo} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color={new THREE.Color('#1ce8b5')} transparent opacity={0.5} />
      </mesh>
      <mesh geometry={ringGeo} rotation={[0, 0, Math.PI / 4]}>
        <meshBasicMaterial color={new THREE.Color('#1ce8b5')} transparent opacity={0.18} />
      </mesh>
      <mesh geometry={ringGeo} rotation={[0, Math.PI / 3, Math.PI / 2.4]} scale={1.04}>
        <meshBasicMaterial color={new THREE.Color('#1ce8b5')} transparent opacity={0.12} />
      </mesh>

      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={2.4} color={'#1ce8b5'} />
      <pointLight position={[-4, -2, -3]} intensity={1.2} color={'#2a7d68'} />
    </group>
  );
}

export default PrivoraBoundary;
