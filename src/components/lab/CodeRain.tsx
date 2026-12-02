import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

const GLYPHS = '01{}[]()<>=;/\\constletfunctionSELECT*FROMDBapi=>$#';
const COLORS = ['#22d3ee', '#4f7cff', '#8b5cf6'];

export function CodeRain({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    let frame = 0;
    let last = 0;
    const fontSize = 14;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 1;
      height = rect.height || 1;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.floor(width / (fontSize + 4));
      drops = Array.from({ length: columns }, () => Math.random() * height);
      speeds = Array.from({ length: columns }, () => 0.6 + Math.random() * 1.8);
      ctx.fillStyle = '#05060d';
      ctx.fillRect(0, 0, width, height);
      if (reduceMotion) drawStatic();
    };

    const drawStatic = () => {
      ctx.fillStyle = '#05060d';
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      for (let i = 0; i < columns; i += 1) {
        for (let j = 0; j < 12; j += 1) {
          const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          const y = height - j * 22;
          ctx.fillStyle = j === 0 ? 'rgba(180, 240, 255, 0.9)' : 'rgba(34, 211, 238, 0.14)';
          ctx.fillText(char, i * (fontSize + 4), y);
        }
      }
    };

    const draw = (time: number) => {
      if (time - last > 45) {
        last = time;
        ctx.fillStyle = 'rgba(5, 6, 13, 0.14)';
        ctx.fillRect(0, 0, width, height);
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < columns; i += 1) {
          const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          const x = i * (fontSize + 4);
          const y = drops[i];
          ctx.fillStyle = Math.random() > 0.86 ? 'rgba(220, 245, 255, 0.95)' : COLORS[i % COLORS.length];
          ctx.shadowColor = COLORS[i % COLORS.length];
          ctx.shadowBlur = 10;
          ctx.fillText(char, x, y);
          ctx.shadowBlur = 0;
          ctx.fillStyle = 'rgba(5, 6, 13, 0.2)';
          ctx.fillText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)], x, y - 18);

          drops[i] += speeds[i] * 3;
          if (drops[i] > height + 40) {
            drops[i] = -20;
            speeds[i] = 0.6 + Math.random() * 1.8;
          }
        }
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!reduceMotion) frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
