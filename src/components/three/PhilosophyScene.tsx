import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLBoundary, isWebGLAvailable } from './WebGLBoundary';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type PhilosophyMode = 'think' | 'engineer' | 'innovate';

/* ── 01 THINK: Analytical Geodesic Brain / Node Matrix ─────────────────────── */
function ThinkSculpture({ active, reduced }: { active: boolean; reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const scaleRef = useRef(active ? 1 : 0.001);

  useFrame((state, delta) => {
    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, active ? 1 : 0.001, 0.09);
    if (!ref.current) return;
    ref.current.scale.setScalar(scaleRef.current);
    ref.current.visible = scaleRef.current > 0.02;
    if (!reduced && active) {
      ref.current.rotation.y += delta * 0.35;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.18;
    }
  });

  return (
    <group ref={ref}>
      <mesh>
        <dodecahedronGeometry args={[1.2, 0]} />
        <meshPhysicalMaterial
          color="#1D2B42"
          metalness={0.85}
          roughness={0.18}
          transparent
          opacity={0.78}
          flatShading
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color="#398BFF" wireframe transparent opacity={0.38} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial
          color="#A9DCFF"
          emissive="#398BFF"
          emissiveIntensity={1.8}
        />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i * Math.PI) / 3;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.9, Math.sin(a * 2) * 0.35, Math.sin(a) * 1.9]}>
            <sphereGeometry args={[0.07, 14, 14]} />
            <meshStandardMaterial color="#A9DCFF" emissive="#A9DCFF" emissiveIntensity={1.6} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ── 02 ENGINEER: Precision Interlocked Module Matrix ──────────────────────── */
function EngineerSculpture({ active, reduced }: { active: boolean; reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const scaleRef = useRef(active ? 1 : 0.001);

  const offsets = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (const x of [-0.62, 0.62]) {
      for (const y of [-0.62, 0.62]) {
        for (const z of [-0.62, 0.62]) {
          arr.push([x, y, z]);
        }
      }
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, active ? 1 : 0.001, 0.09);
    if (!ref.current) return;
    ref.current.scale.setScalar(scaleRef.current);
    ref.current.visible = scaleRef.current > 0.02;
    if (!reduced && active) {
      ref.current.rotation.y += delta * 0.28;
      ref.current.rotation.x = 0.42 + Math.sin(state.clock.elapsedTime * 0.4) * 0.1;
    }
  });

  return (
    <group ref={ref}>
      {offsets.map((pos, idx) => (
        <RoundedBox key={idx} args={[0.72, 0.72, 0.72]} radius={0.07} smoothness={3} position={pos}>
          <meshPhysicalMaterial
            color={idx % 3 === 0 ? '#243652' : '#182130'}
            metalness={0.88}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </RoundedBox>
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.95, 0.028, 16, 90]} />
        <meshStandardMaterial color="#398BFF" emissive="#398BFF" emissiveIntensity={1.1} />
      </mesh>
      <mesh rotation={[0.4, 0.6, 0]}>
        <torusGeometry args={[2.18, 0.014, 12, 90]} />
        <meshStandardMaterial color="#AAB4C2" metalness={0.9} roughness={0.22} />
      </mesh>
    </group>
  );
}

/* ── 03 INNOVATE: Ascending Orbital Acceleration Knot ──────────────────────── */
function InnovateSculpture({ active, reduced }: { active: boolean; reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const scaleRef = useRef(active ? 1 : 0.001);

  useFrame((state, delta) => {
    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, active ? 1 : 0.001, 0.09);
    if (!ref.current) return;
    ref.current.scale.setScalar(scaleRef.current);
    ref.current.visible = scaleRef.current > 0.02;
    if (!reduced && active) {
      ref.current.rotation.y += delta * 0.42;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.45) * 0.22;
    }
  });

  return (
    <group ref={ref}>
      <mesh>
        <torusKnotGeometry args={[0.98, 0.24, 140, 24, 2, 3]} />
        <meshPhysicalMaterial
          color="#263B59"
          metalness={0.92}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>
      <mesh>
        <torusKnotGeometry args={[1.02, 0.035, 140, 10, 2, 3]} />
        <meshStandardMaterial
          color="#A9DCFF"
          emissive="#398BFF"
          emissiveIntensity={1.6}
          roughness={0.2}
        />
      </mesh>
      <mesh rotation={[Math.PI * 0.5, 0, 0]}>
        <torusGeometry args={[2.05, 0.015, 12, 100]} />
        <meshStandardMaterial color="#AAB4C2" metalness={0.9} roughness={0.25} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

function PhilosophyFallback({ mode }: { mode: PhilosophyMode }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex h-48 w-48 items-center justify-center rounded-full border border-[#398BFF]/40 bg-[#181E28]/60 font-mono text-sm uppercase tracking-widest text-[#A9DCFF]">
        {mode}
      </div>
    </div>
  );
}

export function PhilosophyScene({ mode }: { mode: PhilosophyMode }) {
  const reduced = useReducedMotion();
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
  }, []);

  if (!webglOk) return <PhilosophyFallback mode={mode} />;

  return (
    <WebGLBoundary fallback={<PhilosophyFallback mode={mode} />}>
      <div className="h-full w-full" aria-label={`3D engineering philosophy visual for ${mode}`}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.8], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.38} color="#C7DCFF" />
          <directionalLight position={[5, 5, 5]} intensity={2.2} color="#E6F2FF" />
          <directionalLight position={[-5, -3, -3]} intensity={1.3} color="#398BFF" />
          <pointLight position={[0, 0, 2.5]} intensity={1.4} color="#398BFF" />
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="ring"
              intensity={2.2}
              position={[0, 5, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={8}
              color="#A9DCFF"
            />
            <Lightformer
              form="rect"
              intensity={2.5}
              position={[-5, 2, 3]}
              scale={[6, 4, 1]}
              color="#398BFF"
            />
          </Environment>

          <ThinkSculpture active={mode === 'think'} reduced={reduced} />
          <EngineerSculpture active={mode === 'engineer'} reduced={reduced} />
          <InnovateSculpture active={mode === 'innovate'} reduced={reduced} />
        </Canvas>
      </div>
    </WebGLBoundary>
  );
}
