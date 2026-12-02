import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group } from 'three';
import { useDeviceCapability } from '@/lib/useDeviceCapability';
import { usePointer } from '@/lib/usePointer';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { seededRandom } from '@/lib/utils';
import { GlowFallback, SceneCanvas } from '@/components/three/SceneCanvas';

const DISK_COLORS = ['#4f7cff', '#8b5cf6', '#22d3ee', '#4f7cff'];

function DatabaseGroup({ lowPower }: { lowPower: boolean }) {
  const tilt = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const pointer = usePointer();

  const cubes = useMemo(() => {
    const random = seededRandom(5);
    const count = lowPower ? 6 : 11;
    return Array.from({ length: count }, () => {
      const angle = random() * Math.PI * 2;
      const radius = 1.65 + random() * 0.55;
      return {
        x: Math.cos(angle) * radius,
        y: (random() - 0.5) * 2.4,
        z: Math.sin(angle) * radius,
        size: 0.07 + random() * 0.1,
        color: DISK_COLORS[Math.floor(random() * DISK_COLORS.length)],
      };
    });
  }, [lowPower]);

  useFrame((_, delta) => {
    const p = pointer.current;
    if (tilt.current) {
      tilt.current.rotation.x = MathUtils.damp(tilt.current.rotation.x, p.y * 0.2, 3, delta);
      tilt.current.rotation.z = MathUtils.damp(tilt.current.rotation.z, p.x * 0.12, 3, delta);
    }
    if (spin.current) {
      spin.current.rotation.y += delta * 0.28;
    }
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        {[0, 1, 2, 3].map((index) => {
          const color = DISK_COLORS[index];
          return (
            <group key={index} position={[0, -0.9 + index * 0.58, 0]}>
              <mesh>
                <cylinderGeometry args={[1.12, 1.12, 0.26, 64]} />
                <meshStandardMaterial
                  color="#0b1226"
                  emissive={color}
                  emissiveIntensity={0.14}
                  metalness={0.85}
                  roughness={0.3}
                />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[1.13, 0.018, 8, 72]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={1.6}
                  toneMapped={false}
                />
              </mesh>
            </group>
          );
        })}

        <mesh>
          <cylinderGeometry args={[0.015, 0.015, 3.4, 8]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.4} />
        </mesh>

        {cubes.map((cube, index) => (
          <mesh key={index} position={[cube.x, cube.y, cube.z]}>
            <boxGeometry args={[cube.size, cube.size, cube.size]} />
            <meshStandardMaterial
              color={cube.color}
              emissive={cube.color}
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>

      <mesh>
        <sphereGeometry args={[2.4, 32, 32]} />
        <meshBasicMaterial color="#4f7cff" wireframe transparent opacity={0.05} />
      </mesh>
    </group>
  );
}

export function LabDatabase3D({ className }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion();
  const { isMobile, isLowPower } = useDeviceCapability();

  if (reduceMotion) return <GlowFallback className={className} />;

  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 6.2], fov: 46 }}>
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 5, 5]} intensity={60} distance={30} color="#4f7cff" />
      <pointLight position={[-4, -3, 4]} intensity={45} distance={30} color="#8b5cf6" />
      <group scale={isMobile ? 0.82 : 1}>
        <DatabaseGroup lowPower={isLowPower} />
      </group>
    </SceneCanvas>
  );
}
