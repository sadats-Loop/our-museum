# Our Museum

A private, walkable 3D memory museum, built as a gift. One visitor, one device, no backend.
Stack: Next.js (App Router) · JavaScript · React Three Fiber / Three.js / drei · Tailwind · Zustand · GSAP.

## Run it

Needs Node 20.9 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Other commands: `pnpm lint`, `pnpm build`, `pnpm start` (serves the production build).
If pnpm complains about the `packageManager` line in `package.json`, update pnpm (`npm i -g pnpm`) or delete that line.

## Status

Milestone 1 (setup) is done. The page shows a lit floor and a sphere. That is only a smoke test proving the
3D pipeline works; Milestone 2 replaces it with the real museum. The console warning
`THREE.Clock: This module has been deprecated` comes from inside React Three Fiber, not from this code.

## How it fits together

- **One page, one canvas.** `src/app/page.jsx` loads the 3D experience in the browser only (WebGL does not exist on the server).
  Opening screen, character editor and museum will be "phases" of that one canvas, not separate pages,
  so music keeps playing and models never reload.
- **`src/systems/`** is plain JavaScript game logic (movement, companion AI, pathfinding). No React inside, so it is easy to test.
- **`src/components/`** only draws things (`.jsx` files contain JSX). **`src/store/`** holds shared UI state (Zustand).
  Per-frame values (positions, speeds) live in refs, never in state.
- **`src/config/`** holds tunable numbers (quality profiles now, interaction distances later).
- **`src/types/`** is the shared vocabulary. There is no TypeScript here: the data shapes are JSDoc comments
  (VS Code uses them for autocomplete) and the fixed lists (phases, companion states) are frozen objects.
- **`public/models`, `public/animations`, `public/textures`** hold 3D assets. Record each one in `docs/ASSETS.md` first.

Without a TypeScript compiler, typos are not caught for you. This project leans on ESLint (`pnpm lint`),
JSDoc hints and, from Milestone 2, unit tests for the game logic.

## Rules for this project

- Original work only: do not copy Giftvera's code, branding or assets, and do not use third-party clones of it.
  Giftvera's terms say its designs, code and 3D worlds belong to it.
- Private photos, video and music never leave the device.
