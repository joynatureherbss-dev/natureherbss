"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  OrbitControls,
  ContactShadows,
  Sparkles,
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
 * A stylised botanical cream TUBE (cosmetic squeeze-tube with a screw cap)
 * built entirely from primitives so it works in the sandbox without GLTF assets.
 */
function CreamTube({ accent }: { accent: ModelAccent }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.35;
    }
  });

  return (
    <group ref={group} dispose={null} position={[0, -0.15, 0]}>
      {/* ===== Tube body (tall cylinder, slightly tapered) ===== */}
      <mesh position={[0, -0.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.5, 0.53, 2.0, 64]} />
        <meshStandardMaterial
          color={accent.primary}
          roughness={0.32}
          metalness={0.14}
          envMapIntensity={0.85}
        />
      </mesh>

      {/* Rounded bottom (hemisphere) */}
      <mesh position={[0, -1.45, 0]} castShadow receiveShadow scale={[1, 0.5, 1]}>
        <sphereGeometry args={[0.53, 64, 32]} />
        <meshStandardMaterial color={accent.primary} roughness={0.32} metalness={0.14} envMapIntensity={0.85} />
      </mesh>

      {/* ===== Label band (secondary color shell around the body) ===== */}
      <mesh position={[0, -0.35, 0]} castShadow>
        <cylinderGeometry args={[0.504, 0.504, 1.0, 64, 1, true]} />
        <meshStandardMaterial
          color={accent.secondary}
          roughness={0.5}
          metalness={0.06}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Embossed leaf emblem on the front of the label */}
      <mesh position={[0, -0.55, 0.5]} rotation={[0, 0, 0.25]} castShadow>
        <sphereGeometry args={[0.17, 24, 24]} />
        <meshStandardMaterial color={accent.lid} roughness={0.4} metalness={0.6} transparent opacity={0.95} />
      </mesh>
      <mesh position={[0, -0.2, 0.5]} rotation={[0, 0, -0.2]} castShadow>
        <sphereGeometry args={[0.1, 24, 24]} />
        <meshStandardMaterial color={accent.lid} roughness={0.4} metalness={0.6} transparent opacity={0.85} />
      </mesh>

      {/* Brand line on label (thin gold ring) */}
      <mesh position={[0, 0.18, 0]}>
        <torusGeometry args={[0.5, 0.012, 12, 64]} />
        <meshStandardMaterial color={accent.lid} roughness={0.3} metalness={0.9} />
      </mesh>

      {/* ===== Shoulder (frustum narrowing body → neck) ===== */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.19, 0.5, 0.32, 64]} />
        <meshStandardMaterial color={accent.primary} roughness={0.34} metalness={0.14} envMapIntensity={0.85} />
      </mesh>

      {/* ===== Neck ===== */}
      <mesh position={[0, 0.92, 0]} castShadow>
        <cylinderGeometry args={[0.19, 0.19, 0.12, 64]} />
        <meshStandardMaterial color={accent.primary} roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Thread / rim ring at base of neck */}
      <mesh position={[0, 0.98, 0]}>
        <torusGeometry args={[0.19, 0.022, 16, 64]} />
        <meshStandardMaterial color={accent.lid} roughness={0.25} metalness={0.9} />
      </mesh>

      {/* ===== Cap (screw cap, gold) ===== */}
      <mesh position={[0, 1.28, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.23, 0.58, 64]} />
        <meshStandardMaterial color={accent.lid} roughness={0.22} metalness={0.88} envMapIntensity={1.3} />
      </mesh>

      {/* Cap top dome */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.06, 64]} />
        <meshStandardMaterial color={accent.lid} roughness={0.2} metalness={0.92} envMapIntensity={1.3} />
      </mesh>
      <mesh position={[0, 1.64, 0]} scale={[1, 0.45, 1]}>
        <sphereGeometry args={[0.25, 64, 32]} />
        <meshStandardMaterial color={accent.lid} roughness={0.2} metalness={0.92} envMapIntensity={1.3} />
      </mesh>

      {/* Cap ridge detail (two thin rings) */}
      <mesh position={[0, 1.18, 0]}>
        <torusGeometry args={[0.245, 0.012, 12, 64]} />
        <meshStandardMaterial color={accent.primary} roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[0, 1.4, 0]}>
        <torusGeometry args={[0.248, 0.012, 12, 64]} />
        <meshStandardMaterial color={accent.primary} roughness={0.3} metalness={0.5} />
      </mesh>

      {/* Subtle vertical highlight strip */}
      <mesh position={[0.3, -0.45, 0.4]} rotation={[0, -0.6, 0]}>
        <planeGeometry args={[0.12, 1.8]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.14} side={THREE.DoubleSide} />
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
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={position} scale={scale} castShadow>
        <sphereGeometry args={[0.3, 24, 16]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} transparent opacity={0.95} />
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
          <CreamTube accent={accent} />
        </Float>

        {/* floating botanical elements */}
        <Leaf position={[-1.7, 0.9, 0.4]} scale={0.65} color={accent.secondary} rotationSpeed={0.3} />
        <Leaf position={[1.8, 0.2, -0.2]} scale={0.5} color={accent.primary} rotationSpeed={-0.25} />
        <Leaf position={[1.3, 1.5, 0.6]} scale={0.42} color={accent.glow} rotationSpeed={0.4} />
        <Leaf position={[-1.4, -0.4, 0.8]} scale={0.48} color={accent.secondary} rotationSpeed={-0.35} />

        <Sparkles count={36} scale={5} size={2.4} speed={0.4} color={accent.lid} opacity={0.6} />

        <ContactShadows
          position={[0, -1.7, 0]}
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
        camera={{ position: [0, 0.3, 5.4], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={<Loader />}>{scene}</Suspense>
      </Canvas>
    </div>
  );
}
