import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function DribbleLogic() {
const ballRef = useRef<THREE.Mesh>(null);

useFrame(({ clock }) => {
if (!ballRef.current) return;

const elapsedTime = clock.getElapsedTime();
const speed = 7; // Speed of the bounce
const height = 0.9; // Height of the bounce

// Parabolic absolute sine wave bounce formula
const yPos = Math.abs(Math.sin(elapsedTime * speed)) * height;

// Ball position offset next to your player mesh
ballRef.current.position.set(0.4, yPos + 0.1, 0.2);
ballRef.current.rotation.x = elapsedTime * 3;
});

return (
<mesh ref={ballRef}>
<sphereGeometry args={[0.12, 16, 16]} />
<meshBasicMaterial color="#00ffcc" wireframe />
</mesh>
);
}

export default DribbleLogic;

