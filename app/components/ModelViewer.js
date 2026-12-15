"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { AnimatedModel } from "./AnimatedModel";

export default function ModelViewer({ modelPath, className = "h-115 w-full border p-2" }) {

    return (

        <div className={className}>
            <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 15], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[5, 5, 5]} intensity={1.2} />
                <Suspense fallback={null}>
                    <AnimatedModel
                        url={modelPath}
                        scale={0.4}
                        anchorObjectName="G_BarbarianKing_Body:PIV"
                        verticalOffset={-4.5}
                    />
                    <Environment preset="city" />
                </Suspense>
                <OrbitControls
                    makeDefault
                    target={[0, 0, 0]}
                    enableDamping
                    enableZoom={false}
                    enablePan={false}
                    minPolarAngle={Math.PI / 2}
                    maxPolarAngle={Math.PI / 2}
                />
            </Canvas>
        </div>
    );
}