import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface AIOrbProps {
  isInteracting?: boolean;
}

export const AIOrb = ({ isInteracting = false }: AIOrbProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  const targetDistort = useRef(0.3);
  const currentDistort = useRef(0.3);

  useFrame((state) => {
    if (meshRef.current) {
      // Smooth floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }

    if (glowRef.current) {
      // Pulsing glow effect
      const scale = 1.3 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      glowRef.current.scale.setScalar(scale);
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = -state.clock.elapsedTime * 0.2;
      innerRef.current.rotation.z = state.clock.elapsedTime * 0.15;
    }

    // Distortion responds to interaction
    targetDistort.current = isInteracting ? 0.5 : 0.3;
    currentDistort.current += (targetDistort.current - currentDistort.current) * 0.05;
  });

  const gradientColors = useMemo(() => ({
    primary: new THREE.Color('#8B5CF6'),
    secondary: new THREE.Color('#3B82F6'),
    accent: new THREE.Color('#A855F7')
  }), []);

  return (
    <group>
      {/* Outer glow sphere */}
      <Sphere ref={glowRef} args={[1.5, 32, 32]}>
        <meshBasicMaterial
          color={gradientColors.primary}
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Main orb */}
      <Sphere ref={meshRef} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color={gradientColors.primary}
          attach="material"
          distort={currentDistort.current}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          emissive={gradientColors.accent}
          emissiveIntensity={0.4}
        />
      </Sphere>

      {/* Inner core */}
      <Sphere ref={innerRef} args={[0.5, 32, 32]}>
        <meshStandardMaterial
          color={gradientColors.secondary}
          emissive={gradientColors.secondary}
          emissiveIntensity={0.6}
          transparent
          opacity={0.8}
        />
      </Sphere>

      {/* Particle ring */}
      <ParticleRing />
    </group>
  );
};

const ParticleRing = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  const particles = useMemo(() => {
    const count = 50;
    const items = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.8 + Math.random() * 0.3;
      items.push({
        position: [
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 0.5,
          Math.sin(angle) * radius
        ] as [number, number, number],
        scale: 0.02 + Math.random() * 0.03
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[particle.scale, 8, 8]} />
          <meshStandardMaterial
            color="#A855F7"
            emissive="#A855F7"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
};

export default AIOrb;
