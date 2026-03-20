"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment } from "@react-three/drei";

import Box from "./Box";

export default function Scene() {


    return (
        <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
            <color attach="background" args={['mediumpurple']} />

            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow />

            <Box />

            <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
            <Environment preset="city" />
            <OrbitControls makeDefault minDistance={3} maxDistance={10} />
        </Canvas>
    );
}