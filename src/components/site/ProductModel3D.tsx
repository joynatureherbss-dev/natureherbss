"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  OrbitControls,
  ContactShadows,
  Sparkles,
  RoundedBox,
  Html,
} from "@react-three/drei";
import * as THREE from "three";

interface ModelAccent {
  primary: string;
  secondary: string;
  lid: string;
  glow: string;
}

/**
 * A stylised botanical cream-jar built entirely from primitives so it
 * works in the sandbox without external GLTF assets.
 */
function CreamJar({ accent }: { accent: ModelAccent }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.35;
    }
  });

  return (
    <group ref={group} dispose={null}>
      {/* Jar body */}
      <RoundedBox args={[1.7, 1.25, 1.7]} radius={0.32} smoothness={6} position={[0, -0.15, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          color={accent.primary}
          roughness={0.35}
          metalness={0.12}
          envMapIntensity={0.8}
        />
      </RoundedBox>

      {/* Label band */}
      <mesh position={[0, -0.18, 0]} castShadow>
        <cylinderGeometry args={[0.866, 0.866, 0.5, 64, 1, true]} />
        <meshStandardMaterial
          color={accent.secondary}
          roughness={0.5}
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Lid base */}
      <mesh position={[0, 0.62, 0]} castShadow>
        <cylinderGeometry args={[0.92, 0.88, 0.34, 64]} />
        <meshStandardMaterial color={accent.lid} roughness={0.25} metalness={0.85} envMapIntensity={1.2} />
      </mesh>

      {/* Lid top inset */}
      <mesh position={[0, 0.81, 0]} castShadow>
        <cylinderGeometry args={[0.74, 0.78, 0.08, 64]} />
        <meshStandardMaterial color={accent.primary} roughness={0.3} metalness={0.5} envMapIntensity={1} />
      </mesh>

      {/* Gold rim ring */}
      <mesh position={[0, 0.86, 0]}>
        <torusGeometry args={[0.5, 0.035, 16, 64]} />
        <meshStandardMaterial color={accent.lid} roughness={0.2} metalness={0.95} />
      </mesh>

      {/* Embossed leaf on front of label */}
      <group position={[0, -0.18, 0.86]} rotation={[0, 0, 0.2]}>
        <mesh>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshStandardMaterial color={accent.lid} roughness={0.4} metalness={0.6} transparent opacity={0.92} />
        </mesh>
      </group>

      {/* Subtle highlight strip */}
      <mesh position={[0.45, 0.1, 0.6]} rotation={[0, -0.5, 0]}>
        <planeGeometry args={[0.18, 0.9]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/** A simple stylised leaf used as a floating botanical element. */
function Leaf({
  position,
  scale = 1,
  color,
  rotationSpeed = 0.4,
}: {
  position: [number, number, number];
  scale?: number;
  color: string;
  rotationSpeed?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * rotationSpeed;
      ref.current.rotation.y = state.clock.elapsedTime * rotationSpeed * 0.6;
    }
  });
  // leaf shape via a flattened sphere
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={position} scale={scale} castShadow>
        <sphereGeometry args={[0.32, 24, 16]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} transparent opacity={0.95} />
        {/* flatten to leaf-like */}
      </mesh>
    </Float>
  );
}

function Scene({ accent }: { accent: ModelAccent }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 4]} intensity={1.4} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-5, 3, -4]} intensity={0.5} color={accent.glow} />
      <pointLight position={[0, -2, 3]} intensity={0.6} color={accent.glow} />

      <Suspense fallback={null}>
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.6}>
          <CreamJar accent={accent} />
        </Float>

        {/* floating botanical elements */}
        <Leaf position={[-1.7, 0.9, 0.4]} scale={0.7} color={accent.secondary} rotationSpeed={0.3} />
        <Leaf position={[1.8, 0.4, -0.2]} scale={0.55} color={accent.primary} rotationSpeed={-0.25} />
        <Leaf position={[1.2, 1.4, 0.6]} scale={0.45} color={accent.glow} rotationSpeed={0.4} />
        <Leaf position={[-1.3, -0.6, 0.8]} scale={0.5} color={accent.secondary} rotationSpeed={-0.35} />

        <Sparkles count={36} scale={5} size={2.4} speed={0.4} color={accent.lid} opacity={0.6} />

        <ContactShadows
          position={[0, -1.05, 0]}
          opacity={0.45}
          scale={6}
          blur={2.6}
          far={3.5}
          color="#1E2A22"
        />
        <Environment preset="apartment" />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.9}
      />
    </>
  );
}

function Loader() {
  return (
    <Html center>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="h-2 w-2 animate-ping rounded-full bg-accent" />
        rendering 3D…
      </div>
    </Html>
  );
}

export default function ProductModel3D({
  accent,
  className,
}: {
  accent: ModelAccent;
  className?: string;
}) {
  // memoise so Canvas isn't recreated on parent re-renders
  const scene = useMemo(() => <Scene accent={accent} />, [accent]);

  return (
    <div className={className} style={{ width: "100%", height: "100%" }}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.4, 4.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={<Loader />}>{scene}</Suspense>
      </Canvas>
    </div>
  );
}
