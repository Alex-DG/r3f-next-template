'use client' // Still needed for the page if it handles client state

import dynamic from 'next/dynamic'
import Overlay from '@/components/dom/Overlay'
import { useStyleStore } from '@/stores/useStyleStore'

// Import the Scene dynamically
const Scene = dynamic(() => import('@/components/canvas/Scene'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-zinc-950">
      <p className="text-zinc-500 animate-pulse">Loading 3D Scene...</p>
    </div>
  ),
})

export default function Home() {
  const hovered = useStyleStore((state) => state.hovered)

  return (
    <main className={`relative h-screen w-full overflow-hidden bg-zinc-950 ${hovered ? 'cursor-pointer' : 'cursor-auto'}`}>
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>
      <div className="pointer-events-none relative z-10 h-full w-full">
        <Overlay />
      </div>
    </main>
  )
}