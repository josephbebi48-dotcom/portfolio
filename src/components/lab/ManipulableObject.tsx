import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { type Group, type PointLight } from 'three';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { SceneCanvas } from '@/components/three/SceneCanvas';

function ObjectGroup() {
  const group = useRef<Group>(null);
  const light = useRef<PointLight>(null);
  const reduceMotion = usePrefersReducedMotion();

  useFrame((state, delta) => {
    if (group.current && !reduceMotion) {
      group.current.rotation.y += delta * 0.15;
    }
    const elapsed = state.clock.elapsedTime;
    if (light.current) {
      light.current.position.set(Math.cos(elapsed) * 4, Math.sin(elapsed * 0.7) * 3, 4);
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <torusKnotGeometry args={[0.95, 0.3, 220, 32]} />
        <meshStandardMaterial
          color="#0c1428"
          emissive="#4f7cff"
          emissiveIntensity={0.35}
          metalness={0.92}
          roughness={0.16}
        />
      </mesh>
      <mesh scale={1.002}>
        <torusKnotGeometry args={[0.95, 0.3, 120, 12]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.12} />
      </mesh>

      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.9, 0.008, 8, 140]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[0.4, 0, Math.PI / 2.1]}>
        <torusGeometry args={[2.15, 0.006, 8, 140]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.45} />
      </mesh>

      {[0, 1, 2, 3, 4, 5].map((index) => {
        const angle = (index / 6) * Math.PI * 2;
        return (
          <mesh
            key={index}
            position={[Math.cos(angle) * 1.9, Math.sin(angle * 2) * 0.7, Math.sin(angle) * 1.9]}
          >
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? '#22d3ee' : '#8b5cf6'}
              emissive={index % 2 === 0 ? '#22d3ee' : '#8b5cf6'}
              emissiveIntensity={2.4}
              toneMapped={false}
            />
          </mesh>
        );
      })}

      <pointLight ref={light} intensity={45} distance={14} color="#22d3ee" />
    </group>
  );
}

export function ManipulableObject({ className }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 5.4], fov: 46 }} interactive>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color="#cfe0ff" />
      <pointLight position={[-4, -2, 3]} intensity={50} distance={25} color="#8b5cf6" />
      <ObjectGroup />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={!reduceMotion}
        autoRotateSpeed={1.1}
        rotateSpeed={0.9}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 1.45}
      />
    </SceneCanvas>
  );
}
