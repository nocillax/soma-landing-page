"use client";

import Image from "next/image";

/**
 * HeroVisual Component
 *
 * ============================================================
 * 🔮 FUTURE THREE.JS / WebGL INTEGRATION POINT
 * ============================================================
 *
 * This component is an ISOLATED visual wrapper designed for
 * easy swap-out. Currently renders a static image with the SOMA
 * brand photography filter.
 *
 * ARCHITECTURE FOR 3D READINESS:
 * - The container uses a fixed aspect ratio and explicit dimensions
 * - The parent Hero component positions this absolutely/relatively
 *   so a Canvas can fill the same space
 * - No layout dependencies on the image — the container drives sizing
 *
 * To integrate Three.js / @react-three/fiber:
 * 1. npm install @react-three/fiber @react-three/drei three @types/three
 * 2. Replace the <Image /> with a <Canvas /> component
 * 3. The container div already has the correct sizing — just fill it
 * 4. Keep the same id="hero-visual-container" for CSS targeting
 *
 * Example:
 * ```tsx
 * import { Canvas } from '@react-three/fiber'
 * import { OrbitControls, Environment } from '@react-three/drei'
 *
 * const HeroVisual = () => (
 *   <div id="hero-visual-container" className="...same classes...">
 *     <Canvas camera={{ position: [0, 2, 5], fov: 45 }}>
 *       <ambientLight intensity={0.6} />
 *       <directionalLight position={[10, 10, 5]} intensity={0.8} />
 *       <ArchitectureModel />
 *       <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
 *       <Environment preset="city" />
 *     </Canvas>
 *   </div>
 * )
 * ```
 *
 * Props you may want to add:
 * - `mode?: 'image' | '3d'` to toggle between static and 3D
 * - `modelUrl?: string` to load different GLTF/GLB models
 * - `fallback?: ReactNode` to show while 3D loads
 * ============================================================
 */
const HeroVisual = () => {
    return (
        <div
            className="relative w-full"
            id="hero-visual-container"
            data-integration="three-js-ready"
        >
            {/* Container — drives all sizing. A Canvas would fill this same space. */}
            <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-2xl overflow-hidden bg-bg-light">
                <Image
                    src="/images/hero-building.png"
                    alt="Modern architectural building with dramatic geometric glass facade"
                    fill
                    className="object-cover object-center brand-photo"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Warm gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/8 to-transparent" />
            </div>
        </div>
    );
};

export default HeroVisual;
