import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, MeshDistortMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface Skill3DExperienceProps {
  skill: {
    name: string;
    icon: string;
  } | null;
  onClose: () => void;
}

const SkillOrb = ({ skillName }: { skillName: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z = state.clock.elapsedTime * 0.5;
      ringsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
    }
  });

  const getSkillColor = () => {
    const colors: Record<string, string> = {
      'Python': '#3776AB',
      'MySQL': '#4479A1',
      'YOLO': '#00D4AA',
      'OpenCV': '#5C3EE8',
      'HTML': '#E34F26',
      'React.js': '#61DAFB'
    };
    return colors[skillName] || '#8B5CF6';
  };

  const color = getSkillColor();

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group>
        {/* Main skill orb */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.2, 4]} />
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            distort={0.3}
            speed={3}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Orbiting rings */}
        <group ref={ringsRef}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.8, 0.02, 16, 100]} />
            <meshStandardMaterial 
              color={color} 
              emissive={color} 
              emissiveIntensity={0.8}
              transparent
              opacity={0.6}
            />
          </mesh>
          <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
            <torusGeometry args={[2.2, 0.015, 16, 100]} />
            <meshStandardMaterial 
              color={color} 
              emissive={color} 
              emissiveIntensity={0.6}
              transparent
              opacity={0.4}
            />
          </mesh>
        </group>

        {/* Floating particles */}
        <FloatingParticles color={color} />

        {/* Inner core */}
        <mesh>
          <sphereGeometry args={[0.4, 32, 32]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive={color}
            emissiveIntensity={0.8}
            transparent
            opacity={0.9}
          />
        </mesh>
      </group>
    </Float>
  );
};

const FloatingParticles = ({ color }: { color: string }) => {
  const groupRef = useRef<THREE.Group>(null);

  const particles = Array.from({ length: 30 }, (_, i) => ({
    position: [
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 5
    ] as [number, number, number],
    scale: 0.02 + Math.random() * 0.04
  }));

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[particle.scale, 8, 8]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
};

export const Skill3DExperience = ({ skill, onClose }: Skill3DExperienceProps) => {
  if (!skill) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md"
      >
        {/* Close button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-3 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
        >
          <X size={24} />
        </motion.button>

        {/* Skill info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center z-40"
        >
          <div className="text-6xl mb-4">{skill.icon}</div>
          <h2 className="text-4xl font-bold font-heading gradient-text mb-2">{skill.name}</h2>
          <p className="text-muted-foreground">Interactive 3D Skill Experience</p>
        </motion.div>

        {/* 3D Canvas */}
        <div className="w-full h-full">
          <Canvas
            camera={{ position: [0, 0, 6], fov: 50 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
          >
            <Suspense fallback={null}>
              <ambientLight intensity={0.4} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} />
              <spotLight
                position={[0, 10, 0]}
                angle={0.3}
                penumbra={1}
                intensity={0.8}
              />
              
              <SkillOrb skillName={skill.name} />
              
              <Environment preset="night" />
            </Suspense>
          </Canvas>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Skill3DExperience;
