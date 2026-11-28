"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";

/**
 * WebGL "care core" (spec §6.1, §10). Only ever loaded lazily by HeroInteractive on capable
 * desktops; the CSS scene is the fallback everywhere else. Stops rendering when off-screen.
 */

const TEAL = new THREE.Color("#2dd4bf");
const BLUE = new THREE.Color("#3b82f6");
const VIOLET = new THREE.Color("#c4b5fd");

type RingSpec = { radius: number; tiltX: number; tiltY: number; speed: number; color: THREE.Color; opacity: number };

const RINGS: RingSpec[] = [
  { radius: 1.75, tiltX: 72, tiltY: -8, speed: 0.62, color: BLUE, opacity: 0.75 },
  { radius: 2.55, tiltX: 68, tiltY: 14, speed: -0.35, color: TEAL, opacity: 0.55 },
  { radius: 3.4, tiltX: 76, tiltY: -4, speed: 0.21, color: VIOLET, opacity: 0.35 },
];

const deg = THREE.MathUtils.degToRad;

function Core() {
  const mesh = useRef<THREE.Mesh>(null);
  const ping = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const s = 1 + Math.sin((t / 5) * Math.PI * 2) * 0.03;
    mesh.current?.scale.setScalar(s);
    if (ping.current) {
      const p = (t % 3.2) / 3.2;
      ping.current.scale.setScalar(0.9 + p * 1.4);
      (ping.current.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.6;
    }
  });
  return (
    <>
      <mesh ref={mesh}>
        <sphereGeometry args={[0.95, 64, 64]} />
        <meshPhysicalMaterial
          color={BLUE}
          emissive={TEAL}
          emissiveIntensity={0.35}
          roughness={0.25}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.2}
        />
      </mesh>
      <mesh ref={ping}>
        <ringGeometry args={[1.12, 1.14, 96]} />
        <meshBasicMaterial color={TEAL} transparent opacity={0.6} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </>
  );
}

function Orbit({ spec }: { spec: RingSpec }) {
  const node = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const a = clock.elapsedTime * spec.speed;
    node.current?.position.set(Math.cos(a) * spec.radius, Math.sin(a) * spec.radius, 0);
  });
  return (
    <group rotation={[deg(spec.tiltX), deg(spec.tiltY), 0]}>
      <mesh>
        <torusGeometry args={[spec.radius, 0.008, 8, 200]} />
        <meshBasicMaterial color={spec.color} transparent opacity={spec.opacity} toneMapped={false} />
      </mesh>
      <mesh ref={node}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Eases the whole scene toward the pointer (±12° Y, ±9° X). */
function Tilt({ target, children }: { target: RefObject<HTMLElement | null>; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const goal = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      goal.current.x = (e.clientX - r.left) / r.width - 0.5;
      goal.current.y = (e.clientY - r.top) / r.height - 0.5;
    };
    const leave = () => (goal.current = { x: 0, y: 0 });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [target]);
  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.exp(-dt * 4);
    g.rotation.y += (goal.current.x * deg(24) - g.rotation.y) * k;
    g.rotation.x += (goal.current.y * deg(18) - g.rotation.x) * k;
  });
  return <group ref={group}>{children}</group>;
}

export default function Orb3D({ pointerTarget }: { pointerTarget: RefObject<HTMLElement | null> }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && !document.hidden));
    io.observe(el);
    const onVis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="absolute inset-0 transition-opacity duration-1000"
      // Radial mask fades the bloom out before the canvas edge (no visible rectangle).
      style={{
        opacity: ready ? 1 : 0,
        maskImage: "radial-gradient(closest-side, #000 62%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(closest-side, #000 62%, transparent 100%)",
      }}
    >
      <Canvas
        dpr={[1, 1.75]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 9], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => setReady(true)}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[3, 3, 4]} intensity={40} color={TEAL} />
        <pointLight position={[-4, -2, 3]} intensity={30} color={BLUE} />
        <Tilt target={pointerTarget}>
          <Core />
          {RINGS.map((r) => (
            <Orbit key={r.radius} spec={r} />
          ))}
        </Tilt>
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.7} luminanceThreshold={0.55} luminanceSmoothing={0.25} mipmapBlur radius={0.6} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
