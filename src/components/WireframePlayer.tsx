import { Line, OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

type Point = [number, number, number];

const skeleton: Point[][] = [
  [[-0.32, 1.82, 0], [-0.7, 1.48, 0.02], [-0.58, 1.02, 0.12]],
  [[0.32, 1.82, 0], [0.7, 1.52, 0.02], [0.91, 0.82, 0.1]],
  [[-0.23, 1.05, 0], [-0.52, 0.52, 0.04], [-0.88, 0.12, 0.2]],
  [[0.23, 1.05, 0], [0.5, 0.5, 0.04], [0.86, 0.12, 0.2]],
  [[-0.32, 1.82, 0], [0, 1.92, 0], [0.32, 1.82, 0]],
  [[-0.23, 1.05, 0], [0, 0.98, 0], [0.23, 1.05, 0]],
];

function Court() {
  const perimeter: Point[] = [
    [-3, 0.015, -4.5], [3, 0.015, -4.5], [3, 0.015, 4.5],
    [-3, 0.015, 4.5], [-3, 0.015, -4.5],
  ];
  const centerCircle: Point[] = Array.from({ length: 65 }, (_, index) => {
    const angle = (index / 64) * Math.PI * 2;
    return [Math.cos(angle) * 0.72, 0.018, Math.sin(angle) * 0.72];
  });
  const arc: Point[] = Array.from({ length: 49 }, (_, index) => {
    const angle = Math.PI * (0.12 + (index / 48) * 0.76);
    return [Math.cos(angle) * 2.1, 0.02, -1.5 + Math.sin(angle) * 2.1];
  });

  return (
    <group>
      <gridHelper args={[12, 32, '#00f0ff', '#087d91']} position={[0, 0.012, 0]} />
      <Line points={perimeter} color="#4ff8ff" lineWidth={1.5} transparent opacity={0.65} />
      <Line points={centerCircle} color="#4ff8ff" lineWidth={1.2} transparent opacity={0.6} />
      <Line points={arc} color="#4ff8ff" lineWidth={1.2} transparent opacity={0.72} />
      <Line points={[[-3, 0.02, 0], [3, 0.02, 0]]} color="#4ff8ff" lineWidth={1} transparent opacity={0.45} />
    </group>
  );
}

function Player() {
  const ball = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (ball.current) {
      ball.current.position.y = 0.48 + Math.abs(Math.sin(clock.getElapsedTime() * 2.2)) * 0.24;
      ball.current.rotation.z = clock.getElapsedTime() * 0.8;
    }
  });

  return (
    <group position={[0, 0, 0.15]} rotation={[0, -0.12, 0]}>
      <mesh position={[0, 1.55, 0]} rotation={[0, 0, -0.1]}>
        <cylinderGeometry args={[0.46, 0.34, 0.78, 8, 3]} />
        <meshBasicMaterial color="#55f8ff" wireframe toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.88, 0]}>
        <cylinderGeometry args={[0.37, 0.32, 0.36, 8, 2]} />
        <meshBasicMaterial color="#b4ff4f" wireframe toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.18, 0]}>
        <icosahedronGeometry args={[0.25, 2]} />
        <meshBasicMaterial color="#55f8ff" wireframe toneMapped={false} />
      </mesh>
      {skeleton.map((points, index) => (
        <group key={index}>
          <Line points={points} color="#00eaff" lineWidth={5} transparent opacity={0.16} />
          <Line points={points} color="#75fcff" lineWidth={1.8} />
        </group>
      ))}
      {skeleton.flatMap((bone, boneIndex) => bone.slice(1).map((point, pointIndex) => (
        <mesh key={`${boneIndex}-${pointIndex}`} position={point}>
          <icosahedronGeometry args={[0.045, 1]} />
          <meshBasicMaterial color="#baff63" wireframe toneMapped={false} />
        </mesh>
      )))}
      <group ref={ball} position={[0.96, 0.48, 0.1]}>
        <mesh>
          <sphereGeometry args={[0.21, 16, 12]} />
          <meshBasicMaterial color="#baff63" wireframe toneMapped={false} />
        </mesh>
        <Line points={Array.from({ length: 25 }, (_, index) => {
          const angle = (index / 24) * Math.PI * 2;
          return [Math.cos(angle) * 0.213, Math.sin(angle) * 0.213, 0] as Point;
        })} color="#baff63" lineWidth={1.4} />
        <Line points={Array.from({ length: 25 }, (_, index) => {
          const angle = (index / 24) * Math.PI * 2;
          return [0, Math.cos(angle) * 0.213, Math.sin(angle) * 0.213] as Point;
        })} color="#baff63" lineWidth={1.4} />
      </group>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.8} />
      <pointLight position={[2, 4, 3]} color="#00eaff" intensity={18} />
      <pointLight position={[-3, 2, -2]} color="#a7ff43" intensity={12} />
      <Court />
      <Player />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={3.5}
        maxDistance={10}
        maxPolarAngle={Math.PI * 0.49}
      />
    </>
  );
}

export default function WireframePlayer() {
  return (
    <div className="absolute inset-x-0 top-[22%] z-10 h-[60%] cursor-grab touch-none active:cursor-grabbing">
      <Canvas
        camera={{ position: [3.2, 2.7, 6.2], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        aria-label="Interactive 3D wireframe basketball player"
      >
        <Scene />
      </Canvas>
      <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-300/40 bg-[#030a12]/80 px-3 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-cyan-100 shadow-[0_0_14px_rgba(0,229,255,.24)] sm:text-[9px]">
        Drag object to rotate 360°
      </p>
    </div>
  );
}