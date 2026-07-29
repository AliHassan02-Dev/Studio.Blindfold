'use client';

import React, { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Center, Environment, PerspectiveCamera, ContactShadows, AdaptiveDpr, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function Model({ url }) {
  const { scene } = useGLTF(url);
  const meshRef = useRef();

  // Handle ambient movement only, interaction is now handled by OrbitControls
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      // Subtle bobbing for "float" feel
      meshRef.current.position.y = Math.sin(t) * 0.1;
    }
  });

  // Memoize the scene to prevent unnecessary re-renders
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  return (
    <Center>
      <primitive 
        object={clonedScene} 
        ref={meshRef}
        scale={1.5} 
        // Adjust this rotation to change the "front" of the model
        // Current: [0, 0, 0]. Try [0, Math.PI / 2, 0] if you see the side.
        rotation={[0, 0, 0]} 
      />
    </Center>
  );
}

export default function Logo3D() {
  return (
    <div className="logo-3d-wrapper" style={{ width: '100%', height: '100%', minHeight: '400px', cursor: 'grab' }}>
      <Canvas 
        shadows 
        dpr={[1, 2]} 
        gl={{ 
          antialias: false, 
          powerPreference: "high-performance",
          alpha: true 
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        
        {/* Enable Swiping & Mouse-Dragging Interaction */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          enableDamping={true} 
          dampingFactor={0.05} 
          rotateSpeed={0.8}
        />

        <Suspense fallback={null}>
          <Environment preset="city" />
          <AdaptiveDpr pixelated />
          
          <Model url="/assets/real/model.glb" />
          
          <ContactShadows 
            opacity={0.3} 
            scale={8} 
            blur={2.5} 
            far={4} 
            color="#000000" 
          />
        </Suspense>

        <ambientLight intensity={0.5} />
        <spotLight 
          position={[10, 10, 10]} 
          angle={0.15} 
          penumbra={1} 
          intensity={1.2} 
          castShadow 
          shadow-mapSize={[512, 512]}
        />
      </Canvas>
    </div>
  );
}

// Preload the model
if (typeof window !== 'undefined') {
  useGLTF.preload('/assets/real/model.glb');
}
