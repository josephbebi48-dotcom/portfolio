import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, Vector3, type Group, type Mesh } from 'three';
import { useDeviceCapability } from '@/lib/useDeviceCapability';
import { usePointer } from '@/lib/usePointer';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { seededRandom } from '@/lib/utils';
import { GlowFallback, SceneCanvas } from '@/components/three/SceneCanvas';

function NetworkGroup({ lowPower }: { lowPower: boolean }) {
  const tilt = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const packets = useRef<Mesh[]>([]);
  const pointer = usePointer();

  const nodes = useMemo(() => {
    const random = seededRandom(23);
    const count = lowPower ? 10 : 18;
    return Array.from({ length: count }, () => {
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      const radius = 2 + random() * 0.5;
      return new Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta),
      );
    });
  }, [lowPower]);

  const edges = useMemo(() => {
    const values: number[] = [];
    nodes.forEach((node, index) => {
      values.push(node.x, node.y, node.z, 0, 0, 0);
      const next = nodes[(index + 1) % nodes.length];
      values.push(node.x, node.y, node.z, next.x, next.y, next.z);
      if (index % 3 === 0) {
        const far = nodes[(index + 5) % nodes.length];
        values.push(node.x, node.y, node.z, far.x, far.y, far.z);
      }
    });
    return new Float32Array(values);
  }, [nodes]);

  const packetCount = lowPower ? 4 : 7;

  useFrame((state, delta) => {
    const p = pointer.current;
    if (tilt.current) {
      tilt.current.rotation.x = MathUtils.damp(tilt.current.rotation.x, p.y * 0.24, 3, delta);
      tilt.current.rotation.y = MathUtils.damp(tilt.current.rotation.y, p.x * 0.24, 3, delta);
    }
    if (spin.current) {
      spin.current.rotation.y += delta * 0.22;
      spin.current.rotation.z += delta * 0.04;
    }
    const elapsed = state.clock.elapsedTime;
    packets.current.forEach((mesh, index) => {
      if (!mesh) return;
      const angle = elapsed * (0.7 + index * 0.08) + index * 1.4;
      const radius = 2.35 + (index % 3) * 0.32;
      mesh.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 0.8 + index) * 1.5,
        Math.sin(angle) * radius,
      );
    });
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        <mesh>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={2.4}
            toneMapped={false}
          />
        </mesh>

        {nodes.map((node, index) => (
          <mesh key={index} position={[node.x, node.y, node.z]}>
            <sphereGeometry args={[0.05 + (index % 4) * 0.012, 16, 16]} />
            <meshStandardMaterial
              color={index % 3 === 0 ? '#22d3ee' : '#8b5cf6'}
              emissive={index % 3 === 0 ? '#22d3ee' : '#8b5cf6'}
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
        ))}

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[edges, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#4f7cff" transparent opacity={0.22} />
        </lineSegments>
      </group>

      {Array.from({ length: packetCount }, (_, index) => (
        <mesh
          key={`packet-${index}`}
          ref={(element) => {
            if (element) packets.current[index] = element;
          }}
        >
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? '#22d3ee' : '#8b5cf6'}
            emissive={index % 2 === 0 ? '#22d3ee' : '#8b5cf6'}
            emissiveIntensity={3}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export function LabNetwork3D({ className }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion();
  const { isMobile, isLowPower } = useDeviceCapability();

  if (reduceMotion) return <GlowFallback className={className} />;

  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 6.8], fov: 46 }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 4, 6]} intensity={55} distance={30} color="#22d3ee" />
      <pointLight position={[-5, -4, 5]} intensity={45} distance={30} color="#8b5cf6" />
      <group scale={isMobile ? 0.82 : 1}>
        <NetworkGroup lowPower={isLowPower} />
      </group>
    </SceneCanvas>
  );
}
