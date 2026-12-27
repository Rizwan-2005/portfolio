import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLBoundary, isWebGLAvailable } from './WebGLBoundary';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function ArchitectureLattice({ reduced }: { reduced: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const conduitGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector3(-0.9, -1.1, -0.9),
      new THREE.Vector3(-0.9, 1.1, -0.9),
      new THREE.Vector3(0.9, -1.1, -0.9),
      new THREE.Vector3(0.9, 1.1, -0.9),
      new THREE.Vector3(-0.9, -1.1, 0.9),
      new THREE.Vector3(-0.9, 1.1, 0.9),
      new THREE.Vector3(0.9, -1.1, 0.9),
      new THREE.Vector3(0.9, 1.1, 0.9),
    ];
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    return g;
  }, []);

  useEffect(() => () => conduitGeometry.dispose(), [conduitGeometry]);

  useFrame((state, delta) => {
    if (rootRef.current) {
      const targetY = 0.65 + pointer.x * 0.28 + (reduced ? 0 : state.clock.elapsedTime * 0.14);
      const targetX = 0.35 - pointer.y * 0.16;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY,
        0.06
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetX,
        0.06
      );
      if (!reduced) {
        rootRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.1;
      }
    }
    if (orbitRef.current && !reduced) {
      orbitRef.current.rotation.y -= delta * 0.35;
    }
  });

  const layers = [
    { y: 1.05, color: '#1E2A3D', accent: '#A9DCFF', opacity: 0.72 }, // Frontend / Experience
    { y: 0.0, color: '#152030', accent: '#398BFF', opacity: 0.84 },  // Backend / API
    { y: -1.05, color: '#101824', accent: '#7AB8FF', opacity: 0.92 }, // AI / Data Core
  ];

  return (
    <group ref={rootRef} scale={0.95}>
      {layers.map((layer, idx) => (
        <group key={idx} position={[0, layer.y, 0]}>
          <RoundedBox args={[2.25, 0.16, 2.25]} radius={0.05} smoothness={3}>
            <meshPhysicalMaterial
              color={layer.color}
              metalness={0.82}
              roughness={0.22}
              clearcoat={1}
              clearcoatRoughness={0.14}
              transparent
              opacity={layer.opacity}
            />
          </RoundedBox>
          {/* Edge luminous trim */}
          <mesh position={[0, 0.088, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.45 + idx * 0.06, 0.48 + idx * 0.06, 48]} />
            <meshStandardMaterial
              color={layer.accent}
              emissive={layer.accent}
              emissiveIntensity={1.4}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}

      {/* Central intelligence column */}
      <mesh>
        <cylinderGeometry args={[0.09, 0.09, 2.25, 24]} />
        <meshStandardMaterial
          color="#A9DCFF"
          emissive="#398BFF"
          emissiveIntensity={1.6}
          roughness={0.15}
        />
      </mesh>

      {/* Corner structural data conduits */}
      <lineSegments geometry={conduitGeometry}>
        <lineBasicMaterial color="#398BFF" transparent opacity={0.45} />
      </lineSegments>

      {/* Corner glowing pins */}
      {[-0.9, 0.9].map((x) =>
        [-0.9, 0.9].map((z) =>
          [-1.05, 0, 1.05].map((y) => (
            <mesh key={`${x}-${y}-${z}`} position={[x, y + 0.09, z]}>
              <sphereGeometry args={[0.045, 10, 10]} />
              <meshStandardMaterial
                color="#A9DCFF"
                emissive="#398BFF"
                emissiveIntensity={1.5}
              />
            </mesh>
          ))
        )
      )}

      {/* Orbiting calibration nodes */}
      <group ref={orbitRef}>
        {[0, 1, 2].map((i) => {
          const angle = (i * Math.PI * 2) / 3;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.9, Math.sin(angle * 2) * 0.35, Math.sin(angle) * 1.9]}
            >
              <octahedronGeometry args={[0.1, 0]} />
              <meshStandardMaterial
                color="#A9DCFF"
                emissive="#398BFF"
                emissiveIntensity={1.3}
                metalness={0.7}
                roughness={0.2}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function AboutFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-64 w-64">
        <div className="absolute inset-4 rotate-45 rounded-3xl border border-[#398BFF]/40 bg-[#181E28]/60" />
        <div className="absolute inset-12 rotate-45 rounded-2xl border border-[#A9DCFF]/40 bg-[#398BFF]/15" />
      </div>
    </div>
  );
}

export function AboutScene() {
  const reduced = useReducedMotion();
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
  }, []);

  if (!webglOk) return <AboutFallback />;

  return (
    <WebGLBoundary fallback={<AboutFallback />}>
      <div className="h-full w-full" aria-label="Interactive 3D modular architecture visualization">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.2, 6.1], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.4} color="#C7DCFF" />
          <directionalLight position={[4, 6, 5]} intensity={2.0} color="#E6F2FF" />
          <directionalLight position={[-5, -2, -3]} intensity={1.2} color="#398BFF" />
          <pointLight position={[0, 0.5, 2]} intensity={1.2} color="#398BFF" />
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="ring"
              intensity={2}
              position={[0, 5, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={8}
              color="#A9DCFF"
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              position={[-5, 1, 3]}
              scale={[6, 4, 1]}
              color="#398BFF"
            />
          </Environment>
          <ArchitectureLattice reduced={reduced} />
        </Canvas>
      </div>
    </WebGLBoundary>
  );
}
