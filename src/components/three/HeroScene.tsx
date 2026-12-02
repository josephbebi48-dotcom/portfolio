import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import {
  AdditiveBlending,
  MathUtils,
  Vector3,
  type Group,
  type Points,
} from 'three';
import { useDeviceCapability } from '@/lib/useDeviceCapability';
import { usePointer } from '@/lib/usePointer';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { seededRandom } from '@/lib/utils';
import { GlowFallback, SceneCanvas } from './SceneCanvas';

function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[6, 6, 6]} intensity={70} distance={40} color="#4f7cff" />
      <pointLight position={[-6, -4, 4]} intensity={55} distance={40} color="#8b5cf6" />
      <pointLight position={[0, -6, -6]} intensity={35} distance={40} color="#22d3ee" />
    </>
  );
}

interface HeroGroupProps {
  lowPower: boolean;
  offsetX: number;
  scale: number;
}

function HeroGroup({ lowPower, offsetX, scale }: HeroGroupProps) {
  const tilt = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const core = useRef<Group>(null);
  const particles = useRef<Points>(null);
  const pointer = usePointer();

  const nodeCount = lowPower ? 9 : 15;

  const nodes = useMemo(() => {
    const random = seededRandom(17);
    return Array.from({ length: nodeCount }, () => {
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      const radius = 2.15 + random() * 0.85;
      return new Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta),
      );
    });
  }, [nodeCount]);

  const linePositions = useMemo(() => {
    const values: number[] = [];
    nodes.forEach((node, index) => {
      values.push(0, 0, 0, node.x, node.y, node.z);
      const next = nodes[(index + 1) % nodes.length];
      values.push(node.x, node.y, node.z, next.x, next.y, next.z);
    });
    return new Float32Array(values);
  }, [nodes]);

  const dustPositions = useMemo(() => {
    const random = seededRandom(42);
    const count = lowPower ? 220 : 680;
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 3.4 + random() * 5.2;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      values[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      values[i * 3 + 1] = radius * Math.cos(phi);
      values[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return values;
  }, [lowPower]);

  useFrame((state, delta) => {
    const pointerValue = pointer.current;
    if (tilt.current) {
      tilt.current.rotation.x = MathUtils.damp(
        tilt.current.rotation.x,
        pointerValue.y * 0.22,
        3.5,
        delta,
      );
      tilt.current.rotation.y = MathUtils.damp(
        tilt.current.rotation.y,
        pointerValue.x * 0.38,
        3.5,
        delta,
      );
    }
    if (spin.current) {
      spin.current.rotation.y += delta * 0.12;
      spin.current.rotation.x += delta * 0.028;
    }
    if (core.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.025;
      core.current.scale.setScalar(pulse);
    }
    if (particles.current) {
      particles.current.rotation.y += delta * 0.018;
      particles.current.rotation.x += delta * 0.006;
    }
  });

  return (
    <group position={[offsetX, 0, 0]} scale={scale}>
      <group ref={tilt}>
        <group ref={spin}>
          <group ref={core}>
            <mesh>
              <icosahedronGeometry args={[1.55, 1]} />
              <meshBasicMaterial color="#4f7cff" wireframe transparent opacity={0.32} />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[1.1, 0]} />
              <meshStandardMaterial
                color="#0a1024"
                emissive="#4f7cff"
                emissiveIntensity={0.35}
                metalness={0.7}
                roughness={0.25}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[2, 32, 32]} />
              <meshBasicMaterial
                color="#4f7cff"
                transparent
                opacity={0.04}
                blending={AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          </group>

          <mesh rotation={[Math.PI / 2.1, 0.4, 0]}>
            <torusGeometry args={[2.35, 0.008, 8, 160]} />
            <meshBasicMaterial color="#4f7cff" transparent opacity={0.5} />
          </mesh>
          <mesh rotation={[Math.PI / 1.6, -0.5, 0.6]}>
            <torusGeometry args={[2.85, 0.006, 8, 180]} />
            <meshBasicMaterial color="#8b5cf6" transparent opacity={0.42} />
          </mesh>
          <mesh rotation={[0.4, 0.2, Math.PI / 2.3]}>
            <torusGeometry args={[3.25, 0.004, 8, 180]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.28} />
          </mesh>

          {nodes.map((node, index) => (
            <mesh key={`node-${index}`} position={[node.x, node.y, node.z]}>
              <sphereGeometry args={[0.045 + (index % 3) * 0.02, 16, 16]} />
              <meshStandardMaterial
                color={index % 2 === 0 ? '#22d3ee' : '#8b5cf6'}
                emissive={index % 2 === 0 ? '#22d3ee' : '#8b5cf6'}
                emissiveIntensity={2.4}
                toneMapped={false}
              />
            </mesh>
          ))}

          <lineSegments>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
            </bufferGeometry>
            <lineBasicMaterial color="#4f7cff" transparent opacity={0.18} />
          </lineSegments>

          <Float speed={1.5} rotationIntensity={0.7} floatIntensity={0.9}>
            <mesh position={[-3.05, 1.75, -1.1]} rotation={[0.3, 0.5, 0.1]}>
              <boxGeometry args={[0.66, 0.66, 0.66]} />
              <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.55} />
            </mesh>
          </Float>
          <Float speed={1.2} rotationIntensity={0.9} floatIntensity={0.7}>
            <mesh position={[3.1, -1.15, -1.8]} rotation={[0.5, 0.2, 0.4]}>
              <boxGeometry args={[0.5, 0.5, 0.5]} />
              <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.5} />
            </mesh>
          </Float>
          <Float speed={1.8} rotationIntensity={0.5} floatIntensity={1}>
            <mesh position={[2.3, 2.1, -2.6]} rotation={[0.2, 0.8, 0.2]}>
              <octahedronGeometry args={[0.42, 0]} />
              <meshBasicMaterial color="#4f7cff" wireframe transparent opacity={0.45} />
            </mesh>
          </Float>
        </group>
      </group>

      <points ref={particles}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#8b5cf6"
          size={0.032}
          transparent
          opacity={0.72}
          sizeAttenuation
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
    </group>
  );
}

export function HeroScene({ className }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion();
  const { isMobile, isLowPower } = useDeviceCapability();

  if (reduceMotion) {
    return <GlowFallback className={className} />;
  }

  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 8.2], fov: 46 }}>
      <Lights />
      <HeroGroup
        lowPower={isLowPower}
        offsetX={isMobile ? 0 : 1.35}
        scale={isMobile ? 0.78 : 1}
      />
    </SceneCanvas>
  );
}
