"use client";

import dynamic from "next/dynamic";

// WebGL only exists in the browser, so the 3D experience is never rendered on the server.
// (`ssr: false` is only allowed inside a Client Component, which is why this wrapper exists.)
const Experience = dynamic(() => import("./Experience"), {
  ssr: false,
  loading: () => (
    <div className="scene-root grid place-items-center text-sm opacity-70">Loading…</div>
  ),
});

export default function ExperienceLoader() {
  return <Experience />;
}
