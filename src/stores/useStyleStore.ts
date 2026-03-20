import { create } from 'zustand'

interface State {
    color: string
    hovered: boolean
    setHovered: (hovered: boolean) => void
    toggleColor: () => void
}

export const useStyleStore = create<State>((set) => ({
    color: '#ff5733',
    hovered: false,
    setHovered: (hovered) => set({ hovered }),
    toggleColor: () => set((state) => ({
        color: state.color === '#ff5733' ? '#33dbff' : '#ff5733'
    })),
}))