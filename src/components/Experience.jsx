"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { QUALITY_PROFILES } from "@/config/quality";
import { useMuseumStore } from "@/store/museumStore";
import MuseumGallery from "@/components/museum/MuseumGallery";

/**
 * Milestone 2: first architectural pass of the memory museum.
 * Orbit controls are temporary exploration controls; proper walking controls arrive later.
 */
export default function Experience() {
  const quality = useMuseumStore((state) => state.quality);
  const profile = QUALITY_PROFILES[quality] ?? QUALITY_PROFILES.balanced;

  return (
    <div className="scene-root">
      <Canvas
        shadows={profile.shadows ? "percentage" : false}
        dpr={profile.dpr}
        camera={{ position: [0, 5.2, 13.8], fov: 48, near: 0.1, far: 80 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <MuseumGallery profile={profile} />
        <OrbitControls
          makeDefault
          target={[0, 2.1, -1.1]}
          minDistance={5}
          maxDistance={19}
          minPolarAngle={0.35}
          maxPolarAngle={Math.PI / 2.02}
          enableDamping
          dampingFactor={0.07}
          rotateSpeed={0.55}
          zoomSpeed={0.7}
          panSpeed={0.45}
        />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-7">
        <div>
          <p className="text-[10px] uppercase tracking-[0.42em] text-amber-100/60">A place made of memories</p>
          <h1 className="mt-2 font-serif text-2xl tracking-wide text-amber-50 sm:text-3xl">Our Little World</h1>
        </div>
        <div className="rounded-full border border-amber-100/20 bg-black/25 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-amber-50/70 backdrop-blur-md">
          Gallery preview
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-4"
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <p className="rounded-full border border-amber-100/15 bg-black/35 px-4 py-2 text-center text-[11px] tracking-wide text-amber-50/75 backdrop-blur-md">
          Drag to look around · Scroll or pinch to zoom
        </p>
      </div>
    </div>
  );
}
