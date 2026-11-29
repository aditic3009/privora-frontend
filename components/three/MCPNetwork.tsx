'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type NodeKind = 'agent' | 'gateway' | 'service';

interface NetworkNode {
  kind: NodeKind;
  position: [number, number, number];
}

const NODES: NetworkNode[] = [
  { kind: 'agent', position: [-3.4, 1.6, 0] },
  { kind: 'agent', position: [-3.8, -0.4, 0.6] },
  { kind: 'agent', position: [-3.1, -1.8, -0.4] },
  { kind: 'gateway', position: [0, 0, 0] },
  { kind: 'service', position: [3.4, 1.4, -0.5] },
  { kind: 'service', position: [3.8, -0.6, 0.4] },
  { kind: 'service', position: [3.1, -1.7, 0.2] },
];

const KIND_COLOR: Record<NodeKind, string> = {
  agent: '#7dd3fc',
  gateway: '#1ce8b5',
  service: '#e8c461',
};

/** A thin line between two points, oriented along the connection direction */
function ConnectionLine({
  from,
  to,
  color,
}: {
  from: THREE.Vector3;
  to: THREE.Vector3;
  color: string;
}) {
  const obj = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints([from, to]);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.25,
    });
    return new THREE.Line(geometry, material);
  }, [from, to, color]);
  return <primitive object={obj} />;
}

/** Animated pulse travelling along a line between two points */
function Pulse({
  from,
  to,
  color,
  speed,
  offset,
}: {
  from: THREE.Vector3;
  to: THREE.Vector3;
  color: string;
  speed: number;
  offset: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const dir = useMemo(() => to.clone().sub(from), [to, from]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = (state.clock.elapsedTime * speed + offset) % 1;
    const pos = from.clone().add(dir.clone().multiplyScalar(t));
    ref.current.position.copy(pos);
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = Math.sin(t * Math.PI) * 0.9;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.07, 12, 12]} />
      <meshBasicMaterial color={color} transparent opacity={0} />
    </mesh>
  );
}

/**
 * MCPNetwork — a spatial network of AI agents (left), the Privora
 * gateway (centre) and external services (right). Data pulses travel
 * the connections; the gateway gates the flow to the right side.
 */
export function MCPNetwork() {
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(
    () => NODES.map((n) => new THREE.Vector3(...n.position)),
    [],
  );

  const connections = useMemo(() => {
    const conns: { from: number; to: number; kind: 'in' | 'out' }[] = [];
    NODES.forEach((n, i) => {
      if (n.kind === 'agent') conns.push({ from: i, to: 3, kind: 'in' });
      if (n.kind === 'service') conns.push({ from: 3, to: i, kind: 'out' });
    });
    return conns;
  }, []);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.18;
    }
  });

  return (
    <group ref={group}>
      {NODES.map((n, i) => {
        const color = KIND_COLOR[n.kind];
        const size = n.kind === 'gateway' ? 0.55 : 0.28;
        return (
          <group key={i} position={n.position}>
            <mesh>
              <icosahedronGeometry args={[size, 1]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={n.kind === 'gateway' ? 1.6 : 0.9}
                roughness={0.3}
                metalness={0.8}
              />
            </mesh>
            {n.kind === 'gateway' && (
              <mesh scale={1.4}>
                <icosahedronGeometry args={[size, 1]} />
                <meshBasicMaterial color={color} transparent opacity={0.08} />
              </mesh>
            )}
            {/* halo ring for gateway */}
            {n.kind === 'gateway' && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[size * 2.1, 0.01, 12, 80]} />
                <meshBasicMaterial color={color} transparent opacity={0.5} />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Connection lines + pulses */}
      {connections.map((c, i) => {
        const from = positions[c.from];
        const to = positions[c.to];
        const color = c.kind === 'in' ? '#7dd3fc' : '#1ce8b5';
        return (
          <group key={i}>
            <ConnectionLine from={from} to={to} color={color} />
            <Pulse
              from={from}
              to={to}
              color={color}
              speed={c.kind === 'in' ? 0.55 : 0.4}
              offset={i * 0.18}
            />
          </group>
        );
      })}

      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 0]} intensity={3} color="#1ce8b5" />
      <pointLight position={[-5, 2, 3]} intensity={1} color="#7dd3fc" />
      <pointLight position={[5, -2, 3]} intensity={1} color="#e8c461" />
    </group>
  );
}

export default MCPNetwork;
