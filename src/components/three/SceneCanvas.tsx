import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { useDeviceCapability } from '@/lib/useDeviceCapability';

interface SceneCanvasProps {
  children: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov: number };
  interactive?: boolean;
  frameloop?: 'always' | 'demand' | 'never';
}

export function SceneCanvas({
  children,
  className,
  camera = { position: [0, 0, 8], fov: 46 },
  interactive = false,
  frameloop = 'always',
}: SceneCanvasProps) {
  const { dpr, isLowPower } = useDeviceCapability();

  return (
    <Canvas
      className={className}
      dpr={dpr}
      frameloop={frameloop}
      camera={camera}
      gl={{
        antialias: !isLowPower,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ pointerEvents: interactive ? 'auto' : 'none' }}
    >
      {children}
    </Canvas>
  );
}

/** Repli statique élégant quand la 3D est désactivée (reduced motion). */
export function GlowFallback({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="relative grid h-full w-full place-items-center">
        <div className="absolute h-[52%] w-[52%] rounded-full bg-[radial-gradient(circle,rgba(79,124,255,0.35),rgba(139,92,246,0.18)_45%,transparent_70%)] blur-2xl" />
        <div className="absolute h-[46%] w-[46%] rounded-full border border-white/10" />
        <div className="absolute h-[30%] w-[30%] rotate-45 rounded-2xl border border-cyan/30 bg-cyan/5" />
        <div className="absolute h-[18%] w-[18%] rounded-full bg-[linear-gradient(135deg,#4f7cff,#8b5cf6)] opacity-70 blur-[1px]" />
      </div>
    </div>
  );
}
