import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLBoundary, isWebGLAvailable } from './WebGLBoundary';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/* ── Procedural Neural Constellation Shell ─────────────────────────────────── */
function NeuralNetworkShell({ reduced }: { reduced: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Points>(null);

  const { nodePositions, lineGeometry, pulseGeometry } = useMemo(() => {
    const count = 34;
    const radius = 2.08;
    const positions: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const radialJitter = radius + Math.sin(i * 1.7) * 0.14;
      positions.push(
        new THREE.Vector3(
          Math.cos(theta) * r * radialJitter,
          y * radialJitter,
          Math.sin(theta) * r * radialJitter
        )
      );
    }

    const lineCoords: number[] = [];
    const threshold = 1.55;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (positions[i].distanceTo(positions[j]) < threshold) {
          lineCoords.push(
            positions[i].x,
            positions[i].y,
            positions[i].z,
            positions[j].x,
            positions[j].y,
            positions[j].z
          );
        }
      }
    }

    const lGeom = new THREE.BufferGeometry();
    lGeom.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));

    // Data node particles slightly outside shell
    const pArr = new Float32Array(count * 3);
    positions.forEach((p, idx) => {
      pArr[idx * 3] = p.x;
      pArr[idx * 3 + 1] = p.y;
      pArr[idx * 3 + 2] = p.z;
    });
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute('position', new THREE.BufferAttribute(pArr, 3));

    return { nodePositions: positions, lineGeometry: lGeom, pulseGeometry: pGeom };
  }, []);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
      pulseGeometry.dispose();
    };
  }, [lineGeometry, pulseGeometry]);

  useFrame((state, delta) => {
    if (reduced) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.085;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.1;
    }
    if (pulseRef.current) {
      pulseRef.current.rotation.y -= delta * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          color="#398BFF"
          transparent
          opacity={0.34}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {nodePositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx % 5 === 0 ? 0.056 : 0.036, 12, 12]} />
          <meshStandardMaterial
            color={idx % 5 === 0 ? '#A9DCFF' : '#398BFF'}
            emissive={idx % 5 === 0 ? '#A9DCFF' : '#398BFF'}
            emissiveIntensity={idx % 5 === 0 ? 1.8 : 0.9}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      ))}

      <points ref={pulseRef} geometry={pulseGeometry}>
        <pointsMaterial
          color="#A9DCFF"
          size={0.09}
          transparent
          opacity={0.32}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

/* ── Ambient Depth Particle Field ──────────────────────────────────────────── */
function AmbientField({ reduced, count = 130 }: { reduced: boolean; count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.6 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.75;
      positions[i * 3 + 2] = r * Math.cos(phi) - 0.8;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, [count]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((_state, delta) => {
    if (reduced || !ref.current) return;
    ref.current.rotation.y += delta * 0.018;
    ref.current.rotation.z += delta * 0.008;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color="#A9DCFF"
        size={0.032}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ── Floating Code Monolith Tiles (UI / API / AI Layers) ───────────────────── */
function FloatingMonoliths({ reduced }: { reduced: boolean }) {
  const slabs = [
    { pos: [2.65, 1.05, 0.35] as [number, number, number], rot: [0.22, -0.55, 0.1] as [number, number, number], accent: '#398BFF' },
    { pos: [-2.55, -0.82, 0.65] as [number, number, number], rot: [-0.15, 0.62, -0.08] as [number, number, number], accent: '#A9DCFF' },
    { pos: [1.95, -1.78, -0.3] as [number, number, number], rot: [0.35, -0.3, -0.22] as [number, number, number], accent: '#68B0FF' },
  ];

  return (
    <group>
      {slabs.map((slab, idx) => (
        <Float
          key={idx}
          speed={reduced ? 0 : 1.5 + idx * 0.25}
          rotationIntensity={reduced ? 0 : 0.28}
          floatIntensity={reduced ? 0 : 0.4}
        >
          <group position={slab.pos} rotation={slab.rot}>
            {/* Frosted dark glass slab */}
            <RoundedBox args={[0.92, 0.56, 0.075]} radius={0.025} smoothness={3}>
              <meshPhysicalMaterial
                color="#111826"
                metalness={0.55}
                roughness={0.18}
                transparent
                opacity={0.82}
                clearcoat={1}
                clearcoatRoughness={0.12}
              />
            </RoundedBox>
            {/* Subtle edge accent line */}
            <mesh position={[0, 0.17, 0.045]}>
              <boxGeometry args={[0.56, 0.022, 0.01]} />
              <meshStandardMaterial
                color={slab.accent}
                emissive={slab.accent}
                emissiveIntensity={1.6}
                toneMapped={false}
              />
            </mesh>
            {/* Simulated code bars */}
            <mesh position={[-0.08, 0.04, 0.045]}>
              <boxGeometry args={[0.42, 0.018, 0.008]} />
              <meshStandardMaterial color="#AAB4C2" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[-0.14, -0.06, 0.045]}>
              <boxGeometry args={[0.3, 0.018, 0.008]} />
              <meshStandardMaterial color="#6D7A8C" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[-0.04, -0.16, 0.045]}>
              <boxGeometry args={[0.5, 0.018, 0.008]} />
              <meshStandardMaterial color="#398BFF" emissive="#398BFF" emissiveIntensity={0.65} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

/* ── Main Hero Neural Core Sculpture ───────────────────────────────────────── */
function CoreSculpture({ reduced, mobile }: { reduced: boolean; mobile: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);

    if (rootRef.current) {
      const targetRotY = pointer.x * 0.38 + scrollFactor * 0.45;
      const targetRotX = -pointer.y * 0.24 + scrollFactor * 0.2;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.045
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.045
      );
      rootRef.current.position.y = reduced
        ? 0
        : Math.sin(t * 0.65) * 0.14 - scrollFactor * 0.35;
    }

    if (reduced) return;

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.24;
      coreRef.current.rotation.x += delta * 0.12;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= delta * 0.16;
      wireframeRef.current.rotation.z += delta * 0.08;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.18;
      ring1Ref.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.35) * 0.06;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.14;
      ring2Ref.current.rotation.y = Math.PI * 0.22 + Math.cos(t * 0.28) * 0.08;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y += delta * 0.12;
    }
  });

  const scale = mobile ? 0.72 : 1.0;

  return (
    <group ref={rootRef} scale={scale}>
      {/* Central Luminous Intelligence Sphere */}
      <mesh>
        <sphereGeometry args={[0.52, 32, 32]} />
        <meshStandardMaterial
          color="#A9DCFF"
          emissive="#398BFF"
          emissiveIntensity={1.6}
          roughness={0.18}
          metalness={0.2}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Outer translucent ice glow halo */}
      <mesh>
        <sphereGeometry args={[0.74, 32, 32]} />
        <meshBasicMaterial
          color="#398BFF"
          transparent
          opacity={0.12}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Faceted Metallic-Glass Inner Polyhedron */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.02, 0]} />
        <meshPhysicalMaterial
          color="#1E293B"
          metalness={0.9}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
          transparent
          opacity={0.68}
          flatShading
        />
      </mesh>

      {/* Crisp Wireframe Geodesic Cage */}
      <mesh ref={wireframeRef}>
        <icosahedronGeometry args={[1.28, 1]} />
        <meshBasicMaterial
          color="#A9DCFF"
          wireframe
          transparent
          opacity={0.26}
        />
      </mesh>

      {/* Transparent Glass Outer Containment Sphere */}
      <mesh>
        <sphereGeometry args={[1.48, 48, 48]} />
        <meshPhysicalMaterial
          color="#9AC5FF"
          transparent
          opacity={0.14}
          roughness={0.06}
          metalness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.05}
          reflectivity={1}
          depthWrite={false}
        />
      </mesh>

      {/* Precision Gimbal Ring 01 (Brushed Titanium) */}
      <mesh ref={ring1Ref} rotation={[Math.PI * 0.36, 0.3, 0]}>
        <torusGeometry args={[1.82, 0.032, 20, 120]} />
        <meshStandardMaterial
          color="#AAB4C2"
          metalness={0.94}
          roughness={0.2}
        />
      </mesh>

      {/* Precision Gimbal Ring 02 (Electric Blue Accent) */}
      <mesh ref={ring2Ref} rotation={[Math.PI * 0.62, Math.PI * 0.22, 0]}>
        <torusGeometry args={[2.22, 0.02, 16, 120]} />
        <meshStandardMaterial
          color="#398BFF"
          emissive="#398BFF"
          emissiveIntensity={0.85}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Thin Outer Equatorial Calibration Ring */}
      <mesh ref={ring3Ref} rotation={[Math.PI * 0.48, 0, Math.PI * 0.14]}>
        <torusGeometry args={[2.58, 0.011, 12, 140]} />
        <meshStandardMaterial
          color="#6C798C"
          metalness={0.9}
          roughness={0.3}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Neural Network Constellation */}
      <NeuralNetworkShell reduced={reduced} />

      {/* Floating Code Monolith Slabs (desktop & tablet) */}
      {!mobile && <FloatingMonoliths reduced={reduced} />}

      {/* Ambient Depth Particles */}
      <AmbientField reduced={reduced} count={mobile ? 60 : 130} />
    </group>
  );
}

/* ── Graceful Fallback Visual (No WebGL) ───────────────────────────────────── */
function HeroFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-72 w-72 md:h-96 md:w-96">
        <div className="absolute inset-0 rounded-full border border-[#398BFF]/30 bg-gradient-to-br from-[#398BFF]/15 via-transparent to-[#A9DCFF]/10 backdrop-blur-sm" />
        <div className="absolute inset-8 animate-[spin_28s_linear_infinite] rounded-full border border-[#AAB4C2]/30" />
        <div className="absolute inset-16 animate-[spin_20s_linear_infinite_reverse] rounded-full border border-dashed border-[#398BFF]/50" />
        <div className="absolute inset-24 rounded-full bg-gradient-to-tr from-[#398BFF]/40 to-[#A9DCFF]/30 shadow-[0_0_80px_rgba(57,139,255,0.45)]" />
      </div>
    </div>
  );
}

export function HeroScene() {
  const reduced = useReducedMotion();
  const [webglOk, setWebglOk] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (!webglOk) {
    return <HeroFallback />;
  }

  return (
    <WebGLBoundary fallback={<HeroFallback />}>
      <div className="h-full w-full" aria-label="Interactive 3D AI Neural Core sculpture">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.1, 7.2], fov: 40, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          {/* Procedural studio lighting (zero external HDR network fetches) */}
          <ambientLight intensity={0.35} color="#B8D4FF" />
          <directionalLight position={[5, 6, 5]} intensity={2.2} color="#E6F2FF" />
          <directionalLight position={[-6, -3, -4]} intensity={1.4} color="#398BFF" />
          <pointLight position={[0, 0, 2]} intensity={1.8} distance={8} color="#398BFF" />
          <pointLight position={[3, -2, 3]} intensity={0.9} distance={7} color="#A9DCFF" />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="ring"
              intensity={2.2}
              position={[0, 6, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={10}
              color="#A9DCFF"
            />
            <Lightformer
              form="rect"
              intensity={2.8}
              position={[-6, 2, 4]}
              rotation={[0, Math.PI / 3, 0]}
              scale={[8, 4, 1]}
              color="#398BFF"
            />
            <Lightformer
              form="rect"
              intensity={2.0}
              position={[6, -1, 2]}
              rotation={[0, -Math.PI / 3, 0]}
              scale={[6, 6, 1]}
              color="#D8E6FA"
            />
          </Environment>

          <CoreSculpture reduced={reduced} mobile={isMobile} />
        </Canvas>
      </div>
    </WebGLBoundary>
  );
}
