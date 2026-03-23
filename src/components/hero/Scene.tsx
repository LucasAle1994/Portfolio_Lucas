'use client';

import { useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text, useTexture } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';

interface Orb {
  position: [number, number, number];
  color: string;
  size: number;
}

const orbs: Orb[] = [
  { position: [1, 1, 0], color: '#3B82F6', size: 0.8 },
  { position: [-1.5, 0.5, -1], color: '#10B981', size: 1.2 },
  { position: [2, -0.5, 1], color: '#8B5CF6', size: 0.6 },
  { position: [-0.5, 1.5, 2], color: '#F59E0B', size: 1.0 },
  { position: [0, -1, -1.5], color: '#EF4444', size: 0.7 },
  { position: [1.8, 0, 0.5], color: '#06B6D4', size: 0.9 },
  { position: [-1, -1.2, 1], color: '#F97316', size: 0.8 },
  { position: [0.5, 2, -0.8], color: '#8B5CF6', size: 1.1 },
];

export default function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Mouse parallax
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.1, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.y * 0.1, 0.05);
      
      // Rotate orbs
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  const handleMouseMove = (event: MouseEvent) => {
    setMouse({
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: -(event.clientY / window.innerHeight) * 2 + 1,
    });
  };

  // Add listener once
  if (typeof window !== 'undefined') {
    window.addEventListener('mousemove', handleMouseMove);
  }

  return (
    <group ref={groupRef}>
      {/* Ambient light */}
      <ambientLight intensity={0.6} />

      {/* Directional light */}
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />

      {/* Floating orbs */}
      {orbs.map((orb, index) => (
        <Float key={index} speed={1 + index * 0.2} rotationIntensity={0.5} floatIntensity={0.8}>
          <mesh position={orb.position} castShadow receiveShadow>
            <sphereGeometry args={[orb.size, 32, 32]} />
            <meshStandardMaterial 
              color={orb.color}
              roughness={0.1}
              metalness={0.8}
              emissive={orb.color}
              emissiveIntensity={0.05}
            />
          </mesh>
        </Float>
      ))}

      {/* Central element */}
      <Float speed={0.5} rotationIntensity={0.3}>
        <mesh position={[0, 0, 0]} scale={1.5}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial 
            color="#6366F1"
            roughness={0.2}
            metalness={0.9}
            emissive="#6366F1"
            emissiveIntensity={0.1}
            wireframe
          />
        </mesh>
      </Float>

      {/* OrbitControls for desktop */}
      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
        autoRotate={false}
        dampingFactor={0.05}
        rotateSpeed={0.1}
      />
    </group>
  );
}

