"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

/* ---------- 3D SCENE OBJECTS ---------- */

function MedicineBottle({ progress }: { progress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useFrame(() => {
    if (!groupRef.current) return;
    const t = performance.now() * 0.001;

    groupRef.current.position.y = Math.sin(t * 0.4) * 0.06;

    // slow auto-rotate when idle
    groupRef.current.rotation.y += 0.003;

    // subtle lean based on scroll
    groupRef.current.rotation.z = Math.sin(progress * Math.PI) * 0.05;
  });

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: 0,
        transmission: 0.92,
        thickness: 0.5,
        ior: 1.5,
        clearcoat: 1,
        clearcoatRoughness: 0,
        envMapIntensity: 1.2,
      }),
    []
  );

  const capMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x111122,
        metalness: 0.2,
        roughness: 0.5,
      }),
    []
  );

  const liquidMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: 0x00bfa6,
        metalness: 0,
        roughness: 0.05,
        transmission: 0.7,
        thickness: 1,
        ior: 1.33,
        clearcoat: 1,
        clearcoatRoughness: 0,
        emissive: 0x00bfa6,
        emissiveIntensity: 0.08,
      }),
    []
  );

  return (
    <group ref={groupRef} position={[2.8, 0.2, 0]} scale={1.6}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.6, 0.65, 2.2, 48]} />
        <primitive object={glassMaterial} />
      </mesh>
      <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.6, 0.8, 48]} />
        <primitive object={glassMaterial} />
      </mesh>
      <mesh position={[0, 2.0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.38, 0.4, 48]} />
        <primitive object={capMaterial} />
      </mesh>
      <mesh position={[0, -0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.55, 1.6, 48]} />
        <primitive object={liquidMaterial} />
      </mesh>
      <mesh position={[0, -0.1, 0.66]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.1, 1.4]} />
        <meshStandardMaterial color={0x0a0a0a} roughness={0.8} />
      </mesh>
      <FloatingParticles />
    </group>
  );
}

function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.04;
    pointsRef.current.rotation.x += delta * 0.015;
  });

  const positions = useMemo(() => {
    const arr = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i++) {
      const r = 1.8 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const colors = useMemo(() => {
    const arr = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i++) {
      const c = new THREE.Color();
      c.setHSL(0.48 + Math.random() * 0.08, 0.9, 0.45 + Math.random() * 0.25);
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, []);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

/* ---------- CINEMATIC SCROLL SCENE ---------- */

function Scene({ sectionProgress }: { sectionProgress: number }) {
  const { camera } = useThree();

  useEffect(() => {
    // cinematic camera path across sections
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#scroll-root",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
      },
    });

    // 0.0 → 0.25 : hero
    tl.fromTo(camera.position, { z: 5.5, y: 0.1 }, { z: 5.8, y: -0.1, duration: 1, ease: "power2.inOut" }, 0);

    // 0.25 → 0.5 : WHY SRAN – camera pans left
    tl.to(camera.position, { x: -1.8, z: 5.2, duration: 1, ease: "power2.inOut" }, 0.25);

    // 0.5 → 0.75 : MEDICINES / PRESCRIPTION – camera centers, z pushes in
    tl.to(camera.position, { x: 0, z: 4.6, y: 0.15, duration: 1, ease: "power2.inOut" }, 0.5);

    // 0.75 → 1.0 : TRUST / REVIEWS / LOCATION – camera rises and pulls back
    tl.to(camera.position, { x: 1.2, z: 5.2, y: 0.6, duration: 1, ease: "power2.inOut" }, 0.75);

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [camera]);

  useFrame(() => {
    // gentle breath motion on top of scroll-driven camera
    const t = performance.now() * 0.001;
    camera.position.x += Math.sin(t * 0.2) * 0.0004;
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 10, 7]} intensity={2.4} />
      <pointLight position={[-4, 4, -4]} color={0x00bfa6} intensity={2.2} decay={2} distance={18} />
      <pointLight position={[4, -3, 6]} color={0x2255ff} intensity={1.4} decay={2} distance={16} />
      <MedicineBottle progress={sectionProgress} />
    </>
  );
}

/* ---------- PINNED CANVAS WRAPPER ---------- */

export function ScrollScene() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [sectionProgress, setSectionProgress] = useState(0);

  useEffect(() => {
    const root = document.getElementById("scroll-root");
    if (!root) return;

    const st = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.8,
      onUpdate: (self) => {
        setSectionProgress(self.progress);
      },
    });

    return () => st.kill();
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <div ref={canvasContainerRef} className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true,
            powerPreference: "high-performance",
          }}
          dpr={[1, 1.5]}
          style={{ touchAction: "none" }}
        >
          <color attach="background" args={[0x000000]} />
          <fog attach="fog" args={[0x000000, 4, 22]} />
          <Scene sectionProgress={sectionProgress} />
        </Canvas>
      </div>
      {/* subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65) 100%)",
        }}
      />
    </div>
  );
}