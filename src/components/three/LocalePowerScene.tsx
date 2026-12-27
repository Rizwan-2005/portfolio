import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLBoundary, isWebGLAvailable } from './WebGLBoundary';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type MarketplaceRoleFocus = 'all' | 'customer' | 'vendor' | 'delivery' | 'admin';

/* ── Moving Delivery Signal Orb Along Bezier Path ──────────────────────────── */
function DeliveryOrb({
  curve,
  speed,
  offset,
  color,
  reduced,
}: {
  curve: THREE.QuadraticBezierCurve3;
  speed: number;
  offset: number;
  color: string;
  reduced: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = reduced ? offset : (state.clock.elapsedTime * speed + offset) % 1;
    const pos = curve.getPoint(t);
    ref.current.position.copy(pos);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.055, 12, 12]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2.1}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ── Stylized 3D Location Pin ──────────────────────────────────────────────── */
function LocationPin({
  position,
  color,
  highlighted,
  reduced,
}: {
  position: [number, number, number];
  color: string;
  highlighted: boolean;
  reduced: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current || reduced) return;
    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.045;
  });

  return (
    <group ref={ref} position={position} scale={highlighted ? 1.16 : 0.92}>
      <mesh position={[0, 0.24, 0]}>
        <sphereGeometry args={[0.11, 18, 18]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={highlighted ? 1.4 : 0.65}
          metalness={0.5}
          roughness={0.18}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.068, 0.2, 16]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.08, 0.14, 24]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={highlighted ? 0.65 : 0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/* ── Main Hyperlocal City & Network Diorama ────────────────────────────────── */
function HyperlocalDiorama({
  focus,
  reduced,
}: {
  focus: MarketplaceRoleFocus;
  reduced: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);

  const routes = useMemo(() => {
    const hub = new THREE.Vector3(0, 0.52, 0);
    const vendorA = new THREE.Vector3(-1.35, 0.38, -0.65);
    const vendorB = new THREE.Vector3(1.25, 0.38, -0.82);
    const customerA = new THREE.Vector3(-1.12, 0.28, 1.05);
    const customerB = new THREE.Vector3(1.28, 0.3, 0.85);

    const curves = [
      new THREE.QuadraticBezierCurve3(vendorA, new THREE.Vector3(-0.7, 1.15, -0.3), hub),
      new THREE.QuadraticBezierCurve3(vendorB, new THREE.Vector3(0.7, 1.08, -0.4), hub),
      new THREE.QuadraticBezierCurve3(hub, new THREE.Vector3(-0.55, 0.95, 0.55), customerA),
      new THREE.QuadraticBezierCurve3(hub, new THREE.Vector3(0.65, 1.0, 0.45), customerB),
      new THREE.QuadraticBezierCurve3(vendorA, new THREE.Vector3(-1.45, 0.9, 0.2), customerA),
    ];

    const lines = curves.map((curve, idx) => {
      const pts = curve.getPoints(32);
      const geom = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: idx % 2 === 0 ? '#398BFF' : '#A9DCFF',
        transparent: true,
        opacity: 0.62,
      });
      return new THREE.Line(geom, mat);
    });

    return { curves, lines };
  }, []);

  useEffect(() => {
    routes.lines.forEach((lineObj) => {
      const mat = lineObj.material as THREE.LineBasicMaterial;
      mat.opacity = focus === 'all' || focus === 'delivery' ? 0.62 : 0.2;
    });
  }, [focus, routes]);

  useEffect(() => {
    return () => {
      routes.lines.forEach((lineObj) => {
        lineObj.geometry.dispose();
        (lineObj.material as THREE.Material).dispose();
      });
    };
  }, [routes]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    if (!reduced) {
      rootRef.current.rotation.y += delta * 0.14;
      rootRef.current.position.y = -0.18 + Math.sin(state.clock.elapsedTime * 0.6) * 0.06;
    }
  });

  const buildings: {
    pos: [number, number, number];
    size: [number, number, number];
    role: MarketplaceRoleFocus;
    color: string;
    roof: string;
  }[] = [
    // Central Admin / Marketplace Hub
    { pos: [0, 0.42, 0], size: [0.76, 0.84, 0.76], role: 'admin', color: '#1B2A42', roof: '#A9DCFF' },
    // Local Retail Stores (Vendors)
    { pos: [-1.35, 0.28, -0.65], size: [0.58, 0.56, 0.56], role: 'vendor', color: '#182233', roof: '#398BFF' },
    { pos: [1.25, 0.32, -0.82], size: [0.54, 0.64, 0.54], role: 'vendor', color: '#182233', roof: '#398BFF' },
    // Customer Nodes
    { pos: [-1.12, 0.19, 1.05], size: [0.46, 0.38, 0.46], role: 'customer', color: '#141D2B', roof: '#A9DCFF' },
    { pos: [1.28, 0.22, 0.85], size: [0.48, 0.44, 0.48], role: 'customer', color: '#141D2B', roof: '#A9DCFF' },
    // Subtle city context blocks (metallic slate)
    { pos: [-0.25, 0.15, -1.35], size: [0.38, 0.3, 0.38], role: 'all', color: '#121822', roof: '#465468' },
    { pos: [0.42, 0.18, 1.32], size: [0.4, 0.36, 0.36], role: 'all', color: '#121822', roof: '#465468' },
    { pos: [-1.75, 0.12, 0.28], size: [0.3, 0.24, 0.34], role: 'all', color: '#121822', roof: '#465468' },
    { pos: [1.78, 0.16, -0.02], size: [0.32, 0.32, 0.3], role: 'all', color: '#121822', roof: '#465468' },
  ];

  return (
    <group ref={rootRef} position={[0, -0.18, 0]} rotation={[0.18, -0.58, 0]}>
      {/* Isometric City Glass Plinth */}
      <RoundedBox args={[4.4, 0.18, 3.6]} radius={0.08} smoothness={3} position={[0, -0.09, 0]}>
        <meshPhysicalMaterial
          color="#0D121B"
          metalness={0.82}
          roughness={0.28}
          clearcoat={0.8}
        />
      </RoundedBox>

      {/* Subtle glowing perimeter frame on plinth */}
      <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.65, 1.69, 64]} />
        <meshBasicMaterial color="#398BFF" transparent opacity={0.28} side={THREE.DoubleSide} />
      </mesh>

      {/* Grid accent lines */}
      <gridHelper args={[3.9, 10, '#398BFF', '#222D3D']} position={[0, 0.008, 0]} />

      {/* Stores, Hub, Customers & City Blocks */}
      {buildings.map((b, i) => {
        const isHighlighted =
          focus === 'all' ? b.role !== 'all' : focus === b.role;
        return (
          <group key={i} position={b.pos}>
            <RoundedBox args={b.size} radius={0.04} smoothness={2}>
              <meshPhysicalMaterial
                color={isHighlighted && b.role !== 'all' ? '#213554' : b.color}
                metalness={0.84}
                roughness={0.2}
                clearcoat={1}
                clearcoatRoughness={0.1}
              />
            </RoundedBox>
            {/* Rooftop luminous cap */}
            <mesh position={[0, b.size[1] / 2 + 0.015, 0]}>
              <boxGeometry args={[b.size[0] * 0.72, 0.025, b.size[2] * 0.72]} />
              <meshStandardMaterial
                color={b.roof}
                emissive={b.role === 'all' ? '#1E293B' : b.roof}
                emissiveIntensity={isHighlighted ? 1.35 : 0.25}
                metalness={0.6}
                roughness={0.25}
              />
            </mesh>
          </group>
        );
      })}

      {/* Floating Digital Product Cubes */}
      {[
        { pos: [-0.82, 1.25, -0.2] as [number, number, number], size: 0.16, color: '#A9DCFF' },
        { pos: [0.85, 1.32, -0.15] as [number, number, number], size: 0.14, color: '#398BFF' },
        { pos: [0.1, 1.48, 0.28] as [number, number, number], size: 0.18, color: '#A9DCFF' },
      ].map((item, idx) => (
        <Float
          key={idx}
          speed={reduced ? 0 : 1.8 + idx * 0.3}
          rotationIntensity={reduced ? 0 : 0.6}
          floatIntensity={reduced ? 0 : 0.35}
        >
          <mesh position={item.pos}>
            <boxGeometry args={[item.size, item.size, item.size]} />
            <meshPhysicalMaterial
              color={item.color}
              emissive={item.color}
              emissiveIntensity={0.65}
              metalness={0.4}
              roughness={0.12}
              transparent
              opacity={0.78}
              clearcoat={1}
            />
          </mesh>
        </Float>
      ))}

      {/* Stylized Location Pins */}
      <LocationPin
        position={[0, 0.92, 0]}
        color="#A9DCFF"
        highlighted={focus === 'all' || focus === 'admin'}
        reduced={reduced}
      />
      <LocationPin
        position={[-1.35, 0.62, -0.65]}
        color="#398BFF"
        highlighted={focus === 'all' || focus === 'vendor'}
        reduced={reduced}
      />
      <LocationPin
        position={[1.25, 0.7, -0.82]}
        color="#398BFF"
        highlighted={focus === 'all' || focus === 'vendor'}
        reduced={reduced}
      />
      <LocationPin
        position={[-1.12, 0.44, 1.05]}
        color="#74B9FF"
        highlighted={focus === 'all' || focus === 'customer'}
        reduced={reduced}
      />

      {/* Connected Network Arcs */}
      {routes.lines.map((lineObj, idx) => (
        <primitive key={idx} object={lineObj} />
      ))}

      {/* Animated Delivery Signal Orbs */}
      {routes.curves.map((curve, idx) => (
        <DeliveryOrb
          key={idx}
          curve={curve}
          speed={0.28 + idx * 0.04}
          offset={(idx * 0.22) % 1}
          color={idx % 2 === 0 ? '#A9DCFF' : '#398BFF'}
          reduced={reduced}
        />
      ))}
    </group>
  );
}

function LocalePowerFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="rounded-2xl border border-[#398BFF]/35 bg-[#181E28]/60 px-6 py-4 font-mono text-xs uppercase tracking-widest text-[#A9DCFF]">
        localEpower Network
      </div>
    </div>
  );
}

export function LocalePowerScene({ focus }: { focus: MarketplaceRoleFocus }) {
  const reduced = useReducedMotion();
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
  }, []);

  if (!webglOk) return <LocalePowerFallback />;

  return (
    <WebGLBoundary fallback={<LocalePowerFallback />}>
      <div
        className="h-full w-full"
        aria-label="Conceptual 3D hyperlocal marketplace network visualization for localEpower"
      >
        <Canvas
          dpr={[1, 1.65]}
          camera={{ position: [0, 2.55, 5.2], fov: 36 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.42} color="#C7DCFF" />
          <directionalLight position={[5, 7, 5]} intensity={2.2} color="#E6F2FF" />
          <directionalLight position={[-5, 2, -4]} intensity={1.1} color="#398BFF" />
          <pointLight position={[0, 2, 1]} intensity={1.3} distance={7} color="#398BFF" />
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="ring"
              intensity={2.0}
              position={[0, 6, 1]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={8}
              color="#A9DCFF"
            />
            <Lightformer
              form="rect"
              intensity={2.4}
              position={[-5, 2, 4]}
              scale={[6, 4, 1]}
              color="#398BFF"
            />
          </Environment>
          <HyperlocalDiorama focus={focus} reduced={reduced} />
        </Canvas>
      </div>
    </WebGLBoundary>
  );
}
