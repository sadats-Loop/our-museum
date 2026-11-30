"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { QUALITY_PROFILES } from "@/config/quality";
import { useMuseumStore } from "@/store/museumStore";

/**
 * Milestone 1 smoke test: proves Next.js + React Three Fiber + the store + quality profiles
 * are wired together. Milestone 2 replaces this scene with the real museum.
 */
export default function Experience() {
  const quality = useMuseumStore((state) => state.quality);
  // localStorage can hold anything, and plain JavaScript will not warn us, so fall back safely.
  const profile = QUALITY_PROFILES[quality] ?? QUALITY_PROFILES.balanced;

  return (
    <div className="scene-root">
      {/* "percentage" = PCFShadowMap. R3F's default (soft) was removed from Three.js and only logs a warning. */}
      <Canvas
        shadows={profile.shadows ? "percentage" : false}
        dpr={profile.dpr}
        camera={{ position: [4, 3, 6], fov: 45 }}
      >
        <color attach="background" args={["#0f0c09"]} />
        <ambientLight intensity={0.35} />
        <spotLight
          position={[3, 6, 2]}
          angle={0.45}
          penumbra={0.9}
          intensity={160}
          color="#ffd9a0"
          castShadow
          shadow-mapSize={[profile.shadowMapSize, profile.shadowMapSize]}
        />
        <mesh rotation-x={-Math.PI / 2} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#6b5a47" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.6, 0]} castShadow>
          <sphereGeometry args={[0.6, 64, 64]} />
          <meshStandardMaterial color="#d9c3a0" roughness={0.35} />
        </mesh>
        <OrbitControls makeDefault maxPolarAngle={Math.PI / 2.05} />
      </Canvas>
      <p
        className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-xs opacity-60"
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        Milestone 1 pipeline check · quality: {profile.label}
      </p>
    </div>
  );
}
