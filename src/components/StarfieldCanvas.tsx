import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  warm: boolean;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface StarfieldCanvasProps {
  burstKey: number;
  accentHex?: string;
}

export function StarfieldCanvas({ burstKey, accentHex = '#E5BE73' }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstParticlesRef = useRef<BurstParticle[]>([]);
  const accentRef = useRef(accentHex);
  accentRef.current = accentHex;

  // Trigger a luminous starlight burst from screen center when the gift box opens
  useEffect(() => {
    if (burstKey === 0) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const cx = width / 2;
    const cy = height / 2;

    const colors = [accentRef.current, '#F5E6C4', '#FFFFFF', '#B7C8E6'];
    const particles: BurstParticle[] = [];
    for (let i = 0; i < 110; i++) {
      const angle = (Math.PI * 2 * i) / 110 + (Math.random() - 0.5) * 0.25;
      const velocity = 1.4 + Math.random() * 5.8;
      particles.push({
        x: cx + (Math.random() - 0.5) * 24,
        y: cy + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 0.5,
        life: 0,
        maxLife: 65 + Math.random() * 55,
        size: 0.9 + Math.random() * 2.1,
        color: colors[i % colors.length],
      });
    }
    burstParticlesRef.current = particles;
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(180, Math.floor((width * height) / 9500));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.45 + Math.random() * 1.15,
      baseAlpha: 0.15 + Math.random() * 0.55,
      speed: 0.004 + Math.random() * 0.014,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() > 0.72,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      for (const s of stars) {
        const twinkle = prefersReduced
          ? s.baseAlpha
          : s.baseAlpha * (0.65 + 0.35 * Math.sin(tick * s.speed + s.phase));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.warm
          ? `rgba(236, 212, 168, ${twinkle.toFixed(3)})`
          : `rgba(220, 230, 245, ${twinkle.toFixed(3)})`;
        ctx.fill();
      }

      // Render active gift-opening burst particles
      const activeBursts = burstParticlesRef.current;
      if (activeBursts.length > 0) {
        for (let i = activeBursts.length - 1; i >= 0; i--) {
          const p = activeBursts[i];
          p.life += 1;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.975;
          p.vy *= 0.975;

          const progress = p.life / p.maxLife;
          const alpha = Math.max(0, 1 - progress);

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 - progress * 0.35), 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.restore();

          if (p.life >= p.maxLife) {
            activeBursts.splice(i, 1);
          }
        }
      }

      if (!prefersReduced || burstParticlesRef.current.length > 0) {
        frameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
