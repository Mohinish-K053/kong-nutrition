"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const KONG_RED = "#ef233c";
const KONG_RED_DARK = "#b90f27";
const KONG_BLACK = "#08090b";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");

    const update = () => {
      setIsMobile(media.matches);
    };

    update();
    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  return isMobile;
}

function OrbitalRing({
  radius,
  rotation,
  opacity,
  speed,
  color = KONG_RED,
}: {
  radius: number;
  rotation: [number, number, number];
  opacity: number;
  speed: number;
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) {
      return;
    }

    ref.current.rotation.z += delta * speed;
  });

  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, 0.006, 8, 72]} />

      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
      />
    </mesh>
  );
}

function Core({ mobile }: { mobile: boolean }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!ref.current) {
      return;
    }

    ref.current.rotation.y += delta * (mobile ? 0.035 : 0.07);
    ref.current.rotation.x += delta * (mobile ? 0.015 : 0.025);

    const targetScale =
      1 + Math.sin(state.clock.elapsedTime * 0.7) * 0.025;

    ref.current.scale.setScalar(targetScale);
  });

  return (
    <Float
      speed={mobile ? 0.35 : 0.7}
      rotationIntensity={mobile ? 0.04 : 0.08}
      floatIntensity={mobile ? 0.12 : 0.28}
    >
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.55, mobile ? 1 : 2]} />

        <meshStandardMaterial
          color={KONG_BLACK}
          roughness={0.34}
          metalness={0.45}
          transparent
          opacity={mobile ? 0.08 : 0.12}
          depthWrite={false}
        />
      </mesh>
    </Float>
  );
}

function Scene({ mobile }: { mobile: boolean }) {
  return (
    <>
      <ambientLight intensity={mobile ? 0.7 : 0.9} />

      <pointLight
        position={[2, 3, 4]}
        intensity={mobile ? 1.8 : 3.2}
        color={KONG_RED}
      />

      <pointLight
        position={[-3, -2, 2]}
        intensity={mobile ? 0.45 : 0.8}
        color={KONG_RED_DARK}
      />

      <Core mobile={mobile} />

      <OrbitalRing
        radius={2.15}
        rotation={[0.9, 0.2, 0]}
        opacity={mobile ? 0.18 : 0.3}
        speed={mobile ? 0.025 : 0.055}
      />

      {!mobile && (
        <>
          <OrbitalRing
            radius={2.65}
            rotation={[1.3, 0.7, 0.4]}
            opacity={0.13}
            speed={0.045}
            color={KONG_RED_DARK}
          />

          <OrbitalRing
            radius={3.1}
            rotation={[0.4, 1.1, 0.8]}
            opacity={0.07}
            speed={0.035}
            color="#ffffff"
          />
        </>
      )}

      <Sparkles
        count={mobile ? 18 : 45}
        scale={mobile ? [5, 5, 5] : [7, 7, 7]}
        size={mobile ? 1 : 1.2}
        speed={mobile ? 0.06 : 0.12}
        opacity={mobile ? 0.18 : 0.28}
        color={KONG_RED}
      />
    </>
  );
}

function PerformanceController() {
  const { gl } = useThree();

  useEffect(() => {
    gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));

    return () => {
      gl.dispose();
    };
  }, [gl]);

  return null;
}

export function KongHeroScene() {
  const mobile = useIsMobile();

  const canvasConfig = useMemo(
    () => ({
      camera: {
        position: [0, 0, 8] as [number, number, number],
        fov: 42,
      },
      dpr: mobile
        ? ([0.75, 1] as [number, number])
        : ([1, 1.25] as [number, number]),
      gl: {
        antialias: !mobile,
        alpha: true,
        powerPreference: "high-performance" as const,
      },
    }),
    [mobile],
  );

  return (
    <div
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    >
      <Canvas
        camera={canvasConfig.camera}
        dpr={canvasConfig.dpr}
        gl={canvasConfig.gl}
        frameloop="always"
      >
        <PerformanceController />
        <Scene mobile={mobile} />
      </Canvas>
    </div>
  );
}