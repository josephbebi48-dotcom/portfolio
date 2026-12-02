import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges, Float } from '@react-three/drei';
import { AdditiveBlending, MathUtils, Vector3, type Group, type Points } from 'three';
import { useDeviceCapability } from '@/lib/useDeviceCapability';
import { usePointer } from '@/lib/usePointer';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { seededRandom } from '@/lib/utils';
import { GlowFallback, SceneCanvas } from './SceneCanvas';

function AboutGroup({ lowPower }: { lowPower: boolean }) {
  const tilt = useRef<Group>(null);
  const knot = useRef<Group>(null);
  const dust = useRef<Points>(null);
  const pointer = usePointer();

  const orbs = useMemo(() => {
    const random = seededRandom(9);
    return Array.from({ length: lowPower ? 7 : 12 }, () => {
      const radius = 2.1 + random() * 0.9;
      const theta = random() * Math.PI * 2;
      const y = (random() - 0.5) * 2.4;
      return new Vector3(Math.cos(theta) * radius, y, Math.sin(theta) * radius);
    });
  }, [lowPower]);

  const dustPositions = useMemo(() => {
    const random = seededRandom(31);
    const count = lowPower ? 160 : 420;
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.6 + random() * 3.4;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      values[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      values[i * 3 + 1] = radius * Math.cos(phi);
      values[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return values;
  }, [lowPower]);

  useFrame((state, delta) => {
    const p = pointer.current;
    if (tilt.current) {
      tilt.current.rotation.x = MathUtils.damp(tilt.current.rotation.x, p.y * 0.18, 3, delta);
      tilt.current.rotation.y = MathUtils.damp(tilt.current.rotation.y, p.x * 0.28, 3, delta);
    }
    if (knot.current) {
      knot.current.rotation.y += delta * 0.18;
      knot.current.rotation.z += delta * 0.06;
      knot.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.08;
    }
    if (dust.current) {
      dust.current.rotation.y -= delta * 0.02;
    }
  });

  return (
    <group ref={tilt}>
      <group ref={knot}>
        <mesh>
          <torusKnotGeometry args={[1.02, 0.3, 180, 26]} />
          <meshStandardMaterial
            color="#0c1428"
            emissive="#8b5cf6"
            emissiveIntensity={0.32}
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>
        <mesh scale={1.001}>
          <torusKnotGeometry args={[1.02, 0.3, 120, 12]} />
          <meshBasicMaterial color="#4f7cff" wireframe transparent opacity={0.16} />
        </mesh>
      </group>

      <mesh>
        <sphereGeometry args={[2.6, 32, 32]} />
        <meshBasicMaterial color="#4f7cff" wireframe transparent opacity={0.06} />
      </mesh>

      {orbs.map((position, index) => (
        <mesh key={index} position={[position.x, position.y, position.z]}>
          <sphereGeometry args={[0.04 + (index % 3) * 0.015, 12, 12]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? '#22d3ee' : '#8b5cf6'}
            emissive={index % 2 === 0 ? '#22d3ee' : '#8b5cf6'}
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
      ))}

      <Float speed={1.3} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh position={[-2.4, 1.3, -0.8]} rotation={[0.2, 0.6, 0.05]}>
          <boxGeometry args={[1.5, 0.95, 0.04]} />
          <meshStandardMaterial color="#0a1020" emissive="#4f7cff" emissiveIntensity={0.12} metalness={0.4} roughness={0.4} />
          <Edges color="#4f7cff" threshold={20} />
        </mesh>
      </Float>

      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={0.9}>
        <mesh position={[2.5, 1.7, -1.4]} rotation={[0.1, -0.5, 0.1]}>
          <boxGeometry args={[1.2, 0.8, 0.04]} />
          <meshStandardMaterial color="#0a1020" emissive="#8b5cf6" emissiveIntensity={0.12} metalness={0.4} roughness={0.4} />
          <Edges color="#8b5cf6" threshold={20} />
        </mesh>
      </Float>

      <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh position={[1.9, -1.7, -0.6]} rotation={[0.3, 0.4, -0.1]}>
          <boxGeometry args={[1.05, 0.7, 0.04]} />
          <meshStandardMaterial color="#0a1020" emissive="#22d3ee" emissiveIntensity={0.1} metalness={0.4} roughness={0.4} />
          <Edges color="#22d3ee" threshold={20} />
        </mesh>
      </Float>

      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#22d3ee"
          size={0.028}
          transparent
          opacity={0.6}
          sizeAttenuation
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
    </group>
  );
}

export function AboutScene({ className }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion();
  const { isMobile, isLowPower } = useDeviceCapability();

  if (reduceMotion) {
    return <GlowFallback className={className} />;
  }

  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 7.2], fov: 46 }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 5, 5]} intensity={50} distance={30} color="#8b5cf6" />
      <pointLight position={[-5, -3, 4]} intensity={40} distance={30} color="#4f7cff" />
      <group scale={isMobile ? 0.82 : 1}>
        <AboutGroup lowPower={isLowPower} />
      </group>
    </SceneCanvas>
  );
}
