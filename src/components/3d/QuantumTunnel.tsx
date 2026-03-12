import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const QuantumTunnel = () => {
  const tunnelRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const ringsRef = useRef<THREE.Group>(null);

  // Create tunnel rings
  const rings = useMemo(() => {
    const items = [];
    for (let i = 0; i < 40; i++) {
      items.push({
        z: -i * 2,
        scale: 1 + i * 0.1,
        rotation: i * 0.1
      });
    }
    return items;
  }, []);

  // Create particles for the tunnel
  const particles = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 8;
      const z = Math.random() * -80;
      
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = z;

      // Purple to blue gradient colors
      const t = Math.random();
      colors[i * 3] = 0.55 + t * 0.2; // R
      colors[i * 3 + 1] = 0.2 + t * 0.3; // G
      colors[i * 3 + 2] = 0.9 + t * 0.1; // B
    }
    
    return { positions, colors };
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Animate particles flowing through tunnel
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3 + 2] += 0.15; // Move towards camera
        
        // Reset particles that pass the camera
        if (positions[i * 3 + 2] > 5) {
          positions[i * 3 + 2] = -80;
          const angle = Math.random() * Math.PI * 2;
          const radius = 2 + Math.random() * 8;
          positions[i * 3] = Math.cos(angle) * radius;
          positions[i * 3 + 1] = Math.sin(angle) * radius;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
      particlesRef.current.rotation.z = time * 0.05;
    }

    // Rotate tunnel rings
    if (ringsRef.current) {
      ringsRef.current.children.forEach((ring, i) => {
        ring.rotation.z = time * 0.2 + i * 0.1;
        const scale = 1 + Math.sin(time + i * 0.3) * 0.1;
        ring.scale.setScalar(scale);
      });
    }
  });

  return (
    <group ref={tunnelRef}>
      {/* Tunnel rings */}
      <group ref={ringsRef}>
        {rings.map((ring, i) => (
          <mesh key={i} position={[0, 0, ring.z]} rotation={[0, 0, ring.rotation]}>
            <torusGeometry args={[3 + i * 0.15, 0.02, 8, 64]} />
            <meshBasicMaterial
              color={new THREE.Color().setHSL(0.75 - i * 0.005, 0.8, 0.5)}
              transparent
              opacity={0.4 - i * 0.008}
            />
          </mesh>
        ))}
      </group>

      {/* Flowing particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.positions.length / 3}
            array={particles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={particles.colors.length / 3}
            array={particles.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          vertexColors
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Energy beams */}
      <EnergyBeams />

      {/* Central glow */}
      <mesh position={[0, 0, -40]}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
};

const EnergyBeams = () => {
  const beamsRef = useRef<THREE.Group>(null);

  const beams = useMemo(() => {
    const items = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      items.push({
        position: [Math.cos(angle) * 4, Math.sin(angle) * 4, -40] as [number, number, number],
        rotation: [0, 0, angle] as [number, number, number]
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (beamsRef.current) {
      beamsRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={beamsRef}>
      {beams.map((beam, i) => (
        <mesh key={i} position={beam.position} rotation={beam.rotation}>
          <cylinderGeometry args={[0.02, 0.02, 80, 8]} />
          <meshBasicMaterial
            color={new THREE.Color().setHSL(0.75 + i * 0.02, 1, 0.6)}
            transparent
            opacity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
};

export default QuantumTunnel;
