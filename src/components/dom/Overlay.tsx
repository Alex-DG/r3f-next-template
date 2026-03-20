"use client";

import { useStyleStore } from "@/stores/useStyleStore";


export default function Overlay() {
    const { hovered, toggleColor } = useStyleStore();

    return (
        <div className="flex h-full w-full flex-col items-center justify-between p-12 text-center sm:items-start sm:text-left">
            <header className="flex flex-col gap-2">
                <h1 className="max-w-xl text-5xl font-black uppercase italic tracking-tighter text-white sm:text-7xl">
                    Welcome to <span className="text-orange-500">R3F + NextJS</span>
                </h1>
                <p className="text-zinc-600 font-medium">
                    Powered by Tailwind 4, TypeScript, & Zustand
                </p>
            </header>

            <footer className="pointer-events-auto flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${hovered ? 'bg-green-500 animate-pulse' : 'bg-zinc-700'}`} />
                    <p className="text-xs uppercase tracking-widest text-zinc-600">
                        {hovered ? "Interaction Ready" : "Hover the Box"}
                    </p>
                </div>
                <button
                    onClick={toggleColor}
                    className="rounded-full bg-white px-8 py-3 font-bold text-black transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                    Change Box Color
                </button>
            </footer>
        </div>
    );
}