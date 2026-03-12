import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Dashboard-style 3D Model for Bike Data Analysis
export const DashboardModel = () => {
  const groupRef = useRef<THREE.Group>(null);
  const bar1Ref = useRef<THREE.Mesh>(null);
  const bar2Ref = useRef<THREE.Mesh>(null);
  const bar3Ref = useRef<THREE.Mesh>(null);
  const bar4Ref = useRef<THREE.Mesh>(null);
  const lineRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
    }
    // Animate bar heights
    const t = state.clock.elapsedTime;
    if (bar1Ref.current) bar1Ref.current.scale.y = 0.6 + Math.sin(t * 1.2) * 0.3;
    if (bar2Ref.current) bar2Ref.current.scale.y = 0.8 + Math.sin(t * 1.5 + 1) * 0.2;
    if (bar3Ref.current) bar3Ref.current.scale.y = 0.5 + Math.sin(t * 1.0 + 2) * 0.35;
    if (bar4Ref.current) bar4Ref.current.scale.y = 0.7 + Math.sin(t * 1.8 + 3) * 0.25;
    // Animate line chart dots
    if (lineRef.current) {
      lineRef.current.children.forEach((child, i) => {
        child.position.y = 0.5 + Math.sin(t * 1.5 + i * 0.8) * 0.3;
      });
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.3}>
      <group ref={groupRef} scale={0.85}>
        {/* Dashboard screen/panel */}
        <mesh position={[0, 0, -0.1]}>
          <boxGeometry args={[2.2, 1.4, 0.05]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} transparent opacity={0.9} />
        </mesh>
        {/* Screen border glow */}
        <mesh position={[0, 0, -0.08]}>
          <boxGeometry args={[2.3, 1.5, 0.02]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.3} transparent opacity={0.3} />
        </mesh>

        {/* Bar chart */}
        <mesh ref={bar1Ref} position={[-0.7, -0.1, 0]}>
          <boxGeometry args={[0.15, 0.6, 0.08]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.4} />
        </mesh>
        <mesh ref={bar2Ref} position={[-0.45, 0.0, 0]}>
          <boxGeometry args={[0.15, 0.8, 0.08]} />
          <meshStandardMaterial color="#6366F1" emissive="#6366F1" emissiveIntensity={0.4} />
        </mesh>
        <mesh ref={bar3Ref} position={[-0.2, -0.15, 0]}>
          <boxGeometry args={[0.15, 0.5, 0.08]} />
          <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={0.4} />
        </mesh>
        <mesh ref={bar4Ref} position={[0.05, 0.05, 0]}>
          <boxGeometry args={[0.15, 0.7, 0.08]} />
          <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.4} />
        </mesh>

        {/* Line chart dots */}
        <group ref={lineRef}>
          {[0.4, 0.6, 0.8, 1.0, 1.2].map((x, i) => (
            <mesh key={i} position={[x - 0.6, 0.5, 0.05]}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.8} />
            </mesh>
          ))}
        </group>

        {/* Pie chart */}
        <mesh position={[0.7, -0.2, 0.05]}>
          <torusGeometry args={[0.2, 0.08, 8, 24, Math.PI * 1.4]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0.7, -0.2, 0.05]} rotation={[0, 0, Math.PI * 1.4]}>
          <torusGeometry args={[0.2, 0.08, 8, 24, Math.PI * 0.6]} />
          <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.5} />
        </mesh>

        {/* Small data indicator */}
        <mesh position={[0.8, 0.5, 0.05]}>
          <boxGeometry args={[0.3, 0.15, 0.03]} />
          <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.3} transparent opacity={0.7} />
        </mesh>
      </group>
    </Float>
  );
};

// 3D Eye/Camera Model for YOLO Object Detection
export const YoloModel = () => {
  const groupRef = useRef<THREE.Group>(null);
  const scanLineRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
    if (scanLineRef.current) {
      scanLineRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.5;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={groupRef} scale={0.9}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.8, 0.5, 0.4]} />
          <meshStandardMaterial color="#1F2937" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0.25]}>
          <cylinderGeometry args={[0.2, 0.25, 0.15, 32]} />
          <meshStandardMaterial color="#374151" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.35]}>
          <circleGeometry args={[0.18, 32]} />
          <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={0.5} metalness={0.9} roughness={0.1} />
        </mesh>
        <group position={[0, 0, 0.8]}>
          <mesh position={[0, 0.4, 0]}><boxGeometry args={[0.8, 0.02, 0.02]} /><meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.8} /></mesh>
          <mesh position={[0, -0.4, 0]}><boxGeometry args={[0.8, 0.02, 0.02]} /><meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.8} /></mesh>
          <mesh position={[-0.4, 0, 0]}><boxGeometry args={[0.02, 0.8, 0.02]} /><meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.8} /></mesh>
          <mesh position={[0.4, 0, 0]}><boxGeometry args={[0.02, 0.8, 0.02]} /><meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.8} /></mesh>
          <mesh ref={scanLineRef}><boxGeometry args={[0.76, 0.02, 0.01]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={1} transparent opacity={0.8} /></mesh>
        </group>
        <mesh position={[0.5, 0.3, 0]}><sphereGeometry args={[0.05, 16, 16]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.8} /></mesh>
      </group>
    </Float>
  );
};

// 3D Database Model for Purchase & Discount Management System
export const DatabaseModel = () => {
  const groupRef = useRef<THREE.Group>(null);
  const dataFlowRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.25;
    }
    if (dataFlowRef.current) {
      dataFlowRef.current.children.forEach((child, i) => {
        child.position.y = Math.sin(state.clock.elapsedTime * 2 + i * 0.5) * 0.1 + (i - 1) * 0.45;
      });
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={groupRef} scale={0.85}>
        {[0.5, 0, -0.5].map((y, i) => (
          <group key={i}>
            <mesh position={[0, y, 0]}>
              <cylinderGeometry args={[0.5, 0.5, 0.3, 32]} />
              <meshStandardMaterial color={i === 0 ? "#8B5CF6" : i === 1 ? "#6366F1" : "#4F46E5"} metalness={0.7} roughness={0.2} transparent opacity={0.85} />
            </mesh>
            <mesh position={[0, y + 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.5, 32]} />
              <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={0.3} metalness={0.9} roughness={0.1} />
            </mesh>
          </group>
        ))}
        <group ref={dataFlowRef}>
          {[...Array(5)].map((_, i) => (
            <mesh key={i} position={[0.7, (i - 2) * 0.4, 0]}>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.8} />
            </mesh>
          ))}
        </group>
        <mesh position={[0.7, 0, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 1.2, 8]} />
          <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={0.5} transparent opacity={0.5} />
        </mesh>
        <mesh position={[-0.7, 0.3, 0]} rotation={[0, 0, Math.PI / 6]}>
          <boxGeometry args={[0.3, 0.2, 0.05]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.4} transparent opacity={0.9} />
        </mesh>
      </group>
    </Float>
  );
};
