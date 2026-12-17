import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Grid, Line, OrbitControls, useTexture } from '@react-three/drei';
import * as THREE from 'three';

function supportsWebGL() {
  if (typeof window === 'undefined') return false;

  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true }),
    );
  } catch {
    return false;
  }
}

function WebGLFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#030712]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(0,229,255,0.16),transparent_48%)]" />
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(0,229,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.12)_1px,transparent_1px)] [background-size:40px_40px]" />
    </div>
  );
}

function BasketballCourt() {
  return (
    <group position={[0, -0.01, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 16]} />
        <meshStandardMaterial color="#030712" roughness={0.15} metalness={0.85} />
      </mesh>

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

      <Line
        points={[
          [-14, 0.02, -7.5],
          [14, 0.02, -7.5],
          [14, 0.02, 7.5],
          [-14, 0.02, 7.5],
          [-14, 0.02, -7.5],
        ]}
        color="#00E5FF"
        lineWidth={3}
      />
      <Line points={[[0, 0.02, -7.5], [0, 0.02, 7.5]]} color="#00E5FF" lineWidth={3} />
      <Line
        points={Array.from({ length: 65 }, (_, index) => {
          const angle = (Math.PI * 2 * index) / 64;
          return [Math.cos(angle) * 2.2, 0.025, Math.sin(angle) * 2.2] as [number, number, number];
        })}
        color="#67E8F9"
        lineWidth={2.5}
      />

      <Line
        points={[
          [-14, 0.02, -3],
          [-8, 0.02, -3],
          [-8, 0.02, 3],
          [-14, 0.02, 3],
        ]}
        color="#00E5FF"
        lineWidth={2}
      />
      <Line
        points={[
          [14, 0.02, -3],
          [8, 0.02, -3],
          [8, 0.02, 3],
          [14, 0.02, 3],
        ]}
        color="#00E5FF"
        lineWidth={2}
      />

      <Line
        points={Array.from({ length: 33 }, (_, index) => {
          const angle = Math.PI * (index / 32);
          return [-8 + Math.cos(angle) * 6, 0.025, Math.sin(angle) * 6] as [number, number, number];
        })}
        color="#67E8F9"
        lineWidth={2.5}
      />
      <Line
        points={Array.from({ length: 33 }, (_, index) => {
          const angle = Math.PI * (index / 32);
          return [8 - Math.cos(angle) * 6, 0.025, Math.sin(angle) * 6] as [number, number, number];
        })}
        color="#67E8F9"
        lineWidth={2.5}
      />
    </group>
  );
}

function BasketballHoop({ side }: { side: -1 | 1 }) {
  const backboardX = side * 12.5;
  const rimX = side * 11.15;

  return (
    <group>
      <mesh position={[backboardX, 3.25, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[4.4, 2.8, 0.14]} />
        <meshStandardMaterial
          color="#9befff"
          emissive="#00E5FF"
          emissiveIntensity={0.65}
          transparent
          opacity={0.24}
          roughness={0.12}
          metalness={0.25}
        />
      </mesh>
      <Line
        points={[
          [backboardX, 1.85, -2.2],
          [backboardX, 4.65, -2.2],
          [backboardX, 4.65, 2.2],
          [backboardX, 1.85, 2.2],
          [backboardX, 1.85, -2.2],
        ]}
        color="#67E8F9"
        lineWidth={3}
      />
      <Line
        points={[
          [backboardX - side * 0.02, 2.55, -0.9],
          [backboardX - side * 0.02, 3.8, -0.9],
          [backboardX - side * 0.02, 3.8, 0.9],
          [backboardX - side * 0.02, 2.55, 0.9],
          [backboardX - side * 0.02, 2.55, -0.9],
        ]}
        color="#F0ABFC"
        lineWidth={2}
      />

      <mesh position={[rimX, 2.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.78, 0.09, 14, 48]} />
        <meshStandardMaterial color="#f472d0" emissive="#ec4899" emissiveIntensity={2.8} metalness={0.7} roughness={0.18} />
      </mesh>
      <mesh position={[rimX, 2.28, 0]}>
        <cylinderGeometry args={[0.76, 0.42, 1.05, 16, 5, true]} />
        <meshBasicMaterial color="#fbcfe8" wireframe transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[backboardX + side * 0.65, 1.05, 0]}>
        <cylinderGeometry args={[0.16, 0.24, 4.1, 12]} />
        <meshStandardMaterial color="#0e7490" emissive="#00E5FF" emissiveIntensity={0.55} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[backboardX + side * 0.38, 0.13, 0]}>
        <boxGeometry args={[1.4, 0.25, 2.1]} />
        <meshStandardMaterial color="#07111f" emissive="#00E5FF" emissiveIntensity={0.25} metalness={0.9} roughness={0.25} />
      </mesh>
    </group>
  );
}

function PlayerAvatar() {
  const texture = useTexture('/images/player-texture.png');
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <mesh position={[0, 1.75, 0.15]}>
      <planeGeometry args={[7, 3.5]} />
      <meshBasicMaterial map={texture} transparent alphaTest={0.025} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
}

export default function CyberCourt() {
  const webGLAvailable = useMemo(supportsWebGL, []);

  if (!webGLAvailable) {
    return <WebGLFallback />;
  }

  return (
    <div className="absolute inset-0 h-full w-full bg-[#030712]">
      <Canvas
        camera={{ position: [-15, 12, 25], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true }}
        shadows
      >
        <color attach="background" args={['#030712']} />
        <ambientLight intensity={0.25} />
        <pointLight position={[0, 15, 0]} intensity={3.5} color="#00E5FF" />
        <pointLight position={[12, 6, 3]} intensity={2} color="#22D3EE" />
        <directionalLight position={[12, 18, 12]} intensity={1.2} castShadow />

        <BasketballCourt />
        <BasketballHoop side={-1} />
        <BasketballHoop side={1} />
        <Suspense fallback={null}>
          <PlayerAvatar />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={0.75}
          maxPolarAngle={1.35}
          enableDamping
          dampingFactor={0.06}
        />
      </Canvas>
    </div>
  );
}