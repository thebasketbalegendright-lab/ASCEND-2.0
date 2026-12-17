import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Grid, Text, Line, Float } from '@react-three/drei';
import * as THREE from 'three';

// 1. Interactive Cyber Basketball Court
function BasketballCourt() {
  return (
    <group position={[0, -0.01, 0]}>
      {/* Dark Metallic Floor Base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 16]} />
        <meshStandardMaterial color="#030712" roughness={0.15} metalness={0.85} />
      </mesh>

      {/* Cyber Grid Base */}
      <Grid
        args={[30, 16]}
        sectionSize={2}
        sectionColor="#00E5FF"
        cellColor="#0284c7"
        cellSize={0.5}
        fadeDistance={35}
        fadeStrength={1.2}
        position={[0, 0.01, 0]}
      />

      {/* Outer Border */}
      <Line
        points={[
          [-14, 0.02, -7.5], [14, 0.02, -7.5],
          [14, 0.02, 7.5], [-14, 0.02, 7.5],
          [-14, 0.02, -7.5]
        ]}
        color="#00E5FF"
        lineWidth={3}
      />

      {/* Half Court Line & Center Circle */}
      <Line points={[[0, 0.02, -7.5], [0, 0.02, 7.5]]} color="#00E5FF" lineWidth={3} />
      
      {/* 3-Point Arcs & Keys */}
      <Line
        points={[
          [-14, 0.02, -3], [-8, 0.02, -3], [-8, 0.02, 3], [-14, 0.02, 3]
        ]}
        color="#00E5FF"
        lineWidth={2}
      />
      <Line
        points={[
          [14, 0.02, -3], [8, 0.02, -3], [8, 0.02, 3], [14, 0.02, 3]
        ]}
        color="#00E5FF"
        lineWidth={2}
      />
    </group>
  );
}

// 2. Holographic Ring Portal (Arch)
function SciFiArch() {
  const ringRef = useRef();

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <group position={[12, 3.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
      {/* Wireframe Spinning Outer Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[4.2, 0.12, 16, 64]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={2.5} wireframe />
      </mesh>

      {/* Inner Glowing Hologram Field */}
      <mesh>
        <ringGeometry args={[2.2, 4, 32]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>

      {/* Floating Holographic Brand Title */}
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.4}>
        <Text
          position={[0, 0.2, 0.1]}
          fontSize={0.65}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
        >
          ASCEND
        </Text>
        <Text
          position={[0, -0.4, 0.1]}
          fontSize={0.22}
          color="#00E5FF"
          anchorX="center"
          anchorY="middle"
        >
          NETWORK ACTIVE
        </Text>
      </Float>
    </group>
  );
}

// 3. Cyber Building Facility
function CyberBuilding() {
  return (
    <group position={[-12, 4.5, 0]}>
      {/* Building Structure Base */}
      <mesh>
        <boxGeometry args={[6, 9, 14]} />
        <meshStandardMaterial color="#0b1329" roughness={0.1} metalness={0.9} transparent opacity={0.85} />
      </mesh>

      {/* Cyan Wireframe Edge Trimming */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(6.05, 9.05, 14.05)]} />
        <lineBasicMaterial color="#00E5FF" linewidth={2} />
      </lineSegments>
    </group>
  );
}

// 4. Main Export Canvas Component
export default function CyberCourt() {
  return (
    <div className="w-full h-full bg-[#030712] relative">
      <Canvas camera={{ position: [0, 14, 22], fov: 42 }}>
        {/* Environmental Lighting */}
        <ambientLight intensity={0.25} />
        <pointLight position={[0, 15, 0]} intensity={3.5} color="#00E5FF" />
        <directionalLight position={[12, 18, 12]} intensity={1.2} />

        {/* 3D Scene Components */}
        <BasketballCourt />
        <SciFiArch />
        <CyberBuilding />

        {/* Interactive Controls */}
        <OrbitControls
          enablePan={false}
          maxPolarAngle={Math.PI / 2.05}
          minDistance={10}
          maxDistance={35}
        />
      </Canvas>
    </div>
  );
}