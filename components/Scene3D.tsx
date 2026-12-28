"use client";
import { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Core({ small }: { small: boolean }) {
  const group = useRef<THREE.Group>(null);
  const wire = useRef<THREE.Mesh>(null);
  useFrame((s, dt) => {
    const g = group.current; if (!g) return;
    g.rotation.y += dt * 0.12;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, s.pointer.y * 0.35, 0.05);
    g.position.x = THREE.MathUtils.lerp(g.position.x, s.pointer.x * 0.4, 0.05);
    if (wire.current) wire.current.rotation.y -= dt * 0.2;
  });
  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.6, small ? 3 : 5]} />
        <MeshDistortMaterial color="#2f7bff" emissive="#0a2a7a" emissiveIntensity={0.6} roughness={0.25} metalness={0.7} distort={0.38} speed={1.6} />
      </mesh>
      <mesh ref={wire} scale={1.28}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#7fb0ff" wireframe transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function Rings({ small }: { small: boolean }) {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const c = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (a.current) a.current.rotation.z += dt * 0.25;
    if (b.current) b.current.rotation.z -= dt * 0.18;
    if (c.current) c.current.rotation.z += dt * 0.12;
  });
  return (
    <group rotation={[0.9, 0.2, 0.3]}>
      <mesh ref={a}><torusGeometry args={[2.6, 0.012, 8, small ? 64 : 128]} /><meshBasicMaterial color="#7fb0ff" transparent opacity={0.8} /></mesh>
      <mesh ref={b} rotation={[0.5, 0.6, 0]}><torusGeometry args={[3.1, 0.01, 8, small ? 64 : 128]} /><meshBasicMaterial color="#2f7bff" transparent opacity={0.7} /></mesh>
      {!small && <mesh ref={c} rotation={[-0.6, 0.2, 0]}><torusGeometry args={[3.6, 0.008, 8, 128]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.35} /></mesh>}
    </group>
  );
}

function Shapes({ small }: { small: boolean }) {
  const items: { p: [number, number, number]; kind: "box" | "oct" | "ico"; s: number; c: string }[] = [
    { p: [-3, 1.8, 0.5], kind: "box", s: 0.38, c: "#2f7bff" },
    { p: [3.1, -1.6, 0.8], kind: "oct", s: 0.45, c: "#7fb0ff" },
    { p: [2.4, 2.3, -0.5], kind: "ico", s: 0.3, c: "#ffffff" },
    { p: [-2.6, -2.1, 0.6], kind: "oct", s: 0.34, c: "#2f7bff" },
    { p: [0.4, 3.2, -1], kind: "box", s: 0.26, c: "#ffffff" },
    { p: [-0.8, -3.1, 0.2], kind: "ico", s: 0.3, c: "#7fb0ff" },
  ];
  const list = small ? items.slice(0, 3) : items;
  return (
    <>
      {list.map((it, i) => (
        <Float key={i} speed={1.5 + i * 0.2} rotationIntensity={1.4} floatIntensity={1.6}>
          <mesh position={it.p} scale={it.s}>
            {it.kind === "box" ? <boxGeometry args={[1, 1, 1]} /> : it.kind === "oct" ? <octahedronGeometry args={[1]} /> : <icosahedronGeometry args={[1, 0]} />}
            <meshStandardMaterial color={it.c} metalness={0.8} roughness={0.25} emissive={it.c} emissiveIntensity={0.15} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const { pos, col } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const blue = new THREE.Color("#2f7bff"), white = new THREE.Color("#ffffff");
    for (let i = 0; i < count; i++) {
      const r = 3.5 + Math.random() * 4.5;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      pos[i * 3 + 2] = r * Math.cos(ph);
      const c = Math.random() > 0.5 ? blue : white;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    return { pos, col };
  }, [count]);
  useFrame((_, dt) => { if (ref.current) { ref.current.rotation.y += dt * 0.03; ref.current.rotation.x += dt * 0.01; } });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
        <bufferAttribute attach="attributes-color" args={[col, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.85} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function Scene3D() {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const f = () => setSmall(window.innerWidth < 768);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8], fov: 50 }}
      gl={{ alpha: true, antialias: !small, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" />
      <pointLight position={[-5, -2, 3]} intensity={30} color="#2f7bff" />
      <pointLight position={[3, -4, -2]} intensity={15} color="#7fb0ff" />
      <Core small={small} />
      <Rings small={small} />
      <Shapes small={small} />
      <Particles count={small ? 250 : 700} />
    </Canvas>
  );
}
