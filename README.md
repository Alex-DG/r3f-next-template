# R3F + Next.js Template

A starter template for building interactive 3D web experiences using **React Three Fiber** and **Next.js 16**. Ships with a minimal scene (a rotating box with orbit controls) and a clean separation between 3D canvas and DOM UI layers.

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) | Server/client rendering, routing, bundling |
| 3D Engine | [Three.js](https://threejs.org) | WebGL rendering |
| 3D React | [React Three Fiber (R3F)](https://r3f.docs.pmnd.rs) | Declarative Three.js via React components |
| 3D Helpers | [Drei](https://drei.docs.pmnd.rs) | Pre-built R3F components (controls, shadows, environment) |
| State | [Zustand](https://zustand.docs.pmnd.rs) | Lightweight state management shared between 3D & DOM |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) | Utility-first CSS |
| Language | [TypeScript](https://www.typescriptlang.org) | Type safety |

## Architecture

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata, global styles)
│   ├── page.tsx            # Home page — composes Scene + Overlay
│   └── globals.css         # Tailwind imports & CSS variables
│
├── components/
│   ├── canvas/             # 3D components (rendered inside R3F Canvas)
│   │   ├── Scene.tsx       # Canvas setup: camera, lights, environment, controls
│   │   └── Box.tsx         # Interactive rotating box mesh
│   │
│   └── dom/                # HTML/DOM components (rendered as overlay)
│       └── Overlay.tsx     # UI layer with title, status indicator, and button
│
└── stores/
    └── useStyleStore.tsx   # Zustand store shared between canvas & DOM
```

### Key Patterns

- **Canvas / DOM separation** — 3D content lives in `components/canvas/`, HTML UI lives in `components/dom/`. They're layered on the page using absolute positioning + `z-index`.
- **Dynamic import with SSR disabled** — The `Scene` component is loaded via `next/dynamic` with `ssr: false` to avoid server-side WebGL errors.
- **Shared state via Zustand** — The `useStyleStore` store is consumed by both the 3D `Box` component and the DOM `Overlay`, enabling cross-layer reactivity (e.g., hover state, color toggling).
- **React Strict Mode disabled** — Set to `false` in `next.config.ts` to prevent React's dev-mode double-mounting from destroying the WebGL context.

## Getting Started

```bash
# Install dependencies
yarn install

# Start the dev server
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see the scene.

## Deployment

```bash
# Production build
yarn build

# Start production server
yarn start
```

Deploy easily on [Vercel](https://vercel.com) — no additional configuration needed.

## License

MIT
