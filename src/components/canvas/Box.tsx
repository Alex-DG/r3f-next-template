"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Mesh, MathUtils } from "three" // Import MathUtils
import { useStyleStore } from "@/stores/useStyleStore"

export default function Box() {
    const meshRef = useRef<Mesh>(null!)

    const { color, hovered, setHovered, toggleColor } = useStyleStore()

    useFrame((_, delta) => {
        // Target scale
        const targetScale = hovered ? 1.2 : 1

        // Smoothly interpolate the current scale toward the target
        meshRef.current.scale.lerp({ x: targetScale, y: targetScale, z: targetScale } as any, 0.1)

        // Rotation animation
        meshRef.current.rotation.x += delta * 0.5
        meshRef.current.rotation.y += delta * 0.2
    })

    return (
        <mesh
            ref={meshRef}
            onClick={toggleColor}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            castShadow
        >
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <meshStandardMaterial color={color} roughness={0.3} metalness={0.8} />
        </mesh>
    )
}