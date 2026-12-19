import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// A stylised cluster: a control-plane core, worker nodes and the links between them.
// It turns on its own and stops when the hero is off-screen or the visitor asks for
// reduced motion, so it never burns a frame nobody is looking at.
const NODES = 14;
const ACCENT = '#4CB782';
const ACCENT_LIGHT = '#8BDDB2';
const LINK = '#2F6B4F';

function Cluster() {
  const group = useRef();
  const shell = useRef();
  const core = useRef();

  const { nodes, edges } = useMemo(() => {
    const nodes = Array.from({ length: NODES }, (_, i) => {
      const phi = Math.acos(1 - 2 * (i + 0.5) / NODES), theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.1 + (i % 3) * 0.35;
      return new THREE.Vector3(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) * 0.8, r * Math.sin(phi) * Math.sin(theta));
    });
    const edges = [];
    nodes.forEach((n, i) => {
      edges.push([new THREE.Vector3(), n]);
      const j = (i + 1) % NODES;
      if (n.distanceTo(nodes[j]) < 3.2) edges.push([n, nodes[j]]);
    });
    return { nodes, edges };
  }, []);

  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(edges.flatMap(([a, b]) => [...a.toArray(), ...b.toArray()]), 3));
    return g;
  }, [edges]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += 0.0042;
      group.current.rotation.x = 0.22 + Math.sin(t * 0.35) * 0.06;
    }
    if (shell.current) shell.current.rotation.y -= 0.0026;
    if (core.current) {
      const s = 1 + Math.sin(t * 1.1) * 0.06;
      core.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group} rotation={[0.25, -0.5, 0]}>
      {/* control plane */}
      <mesh ref={core}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color={ACCENT_LIGHT} wireframe transparent opacity={0.95} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.55, 0]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.16} />
      </mesh>
      {/* outer shell, counter-rotating */}
      <mesh ref={shell}>
        <icosahedronGeometry args={[3.4, 1]} />
        <meshBasicMaterial color={LINK} wireframe transparent opacity={0.22} />
      </mesh>
      <lineSegments geometry={lineGeo}><lineBasicMaterial color={LINK} transparent opacity={0.9} /></lineSegments>
      {nodes.map((n, i) => (
        <mesh key={i} position={n}>
          <boxGeometry args={[0.24, 0.24, 0.24]} />
          <meshBasicMaterial color={i % 2 === 0 ? ACCENT : ACCENT_LIGHT} wireframe transparent opacity={i % 2 === 0 ? 0.95 : 0.6} />
        </mesh>
      ))}
    </group>
  );
}

export default function Scene3D() {
  const host = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = host.current; if (!el) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let onScreen = false;
    const sync = () => setLive(onScreen && !calm.matches && !document.hidden);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); }, { threshold: 0.05 });
    io.observe(el);
    calm.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => { io.disconnect(); calm.removeEventListener('change', sync); document.removeEventListener('visibilitychange', sync); };
  }, []);

  return (
    <div ref={host} className="h-full w-full">
      <Canvas frameloop={live ? 'always' : 'demand'} camera={{ position: [0, 0, 7.5], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }} style={{ pointerEvents: 'none' }}>
        <Cluster />
      </Canvas>
    </div>
  );
}
