import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Environment } from '@react-three/drei';
import * as THREE from 'three';
import QuantumTunnel from './QuantumTunnel';

interface SceneProps {
  isInteracting?: boolean;
}

const CameraController = () => {
  const { camera, pointer } = useThree();
  const targetPosition = useRef(new THREE.Vector3(0, 0, 5));

  useFrame(() => {
    // Smooth camera movement based on mouse position
    targetPosition.current.x = pointer.x * 0.5;
    targetPosition.current.y = pointer.y * 0.3;
    
    camera.position.x += (targetPosition.current.x - camera.position.x) * 0.02;
    camera.position.y += (targetPosition.current.y - camera.position.y) * 0.02;
    camera.lookAt(0, 0, -20);
  });

  return null;
};

const Scene = ({ isInteracting = false }: SceneProps) => {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <CameraController />
        
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#8B5CF6" />
        <pointLight position={[-10, -10, -10]} intensity={0.4} color="#3B82F6" />

        {/* Quantum Tunnel */}
        <QuantumTunnel />

        {/* Stars background */}
        <Stars
          radius={100}
          depth={50}
          count={3000}
          factor={4}
          saturation={0.5}
          fade
          speed={0.3}
        />

        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
};

export default Scene;
