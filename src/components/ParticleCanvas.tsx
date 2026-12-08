import { useEffect, useRef } from 'react';
import type { AccentColor } from '../data/portfolioData';

interface ParticleCanvasProps {
  isDark: boolean;
  accentColor: AccentColor;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tone: 'primary' | 'secondary';
}

const ACCENT_PARTICLE_COLORS: Record<AccentColor, { light: string; dark: string; secondaryLight: string; secondaryDark: string }> = {
  cyan: { light: '#006875', dark: '#00E5FF', secondaryLight: '#5516BE', secondaryDark: '#8B5CF6' },
  violet: { light: '#6D28D9', dark: '#C4B5FD', secondaryLight: '#BE185D', secondaryDark: '#F472B6' },
  emerald: { light: '#047857', dark: '#34D399', secondaryLight: '#4D7C0F', secondaryDark: '#A3E635' },
  rose: { light: '#BE123C', dark: '#FB7185', secondaryLight: '#C2410C', secondaryDark: '#FB923C' },
};

const rgbaPrefix = (hex: string) => {
  const value = Number.parseInt(hex.slice(1), 16);
  const red = (value >> 16) & 255;
  const green = (value >> 8) & 255;
  const blue = value & 255;
  return `rgba(${red}, ${green}, ${blue},`;
};

export function ParticleCanvas({ isDark, accentColor }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };

    const particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(54, Math.max(20, Math.floor((width * height) / 22000)));
      particles.length = 0;
      for (let i = 0; i < targetCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius: 1.2 + Math.random() * 1.4,
          tone: i % 3 === 0 ? 'secondary' : 'primary',
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const palette = ACCENT_PARTICLE_COLORS[accentColor];
      const primaryColor = rgbaPrefix(isDark ? palette.dark : palette.light);
      const secondaryColor = rgbaPrefix(isDark ? palette.secondaryDark : palette.secondaryLight);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            p.x -= (dx / dist) * 0.35;
            p.y -= (dy / dist) * 0.35;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.tone === 'primary' ? primaryColor : secondaryColor} ${isDark ? 0.75 : 0.9})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * (isDark ? 0.25 : 0.3);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `${primaryColor} ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [isDark, accentColor]);

  return (
    <canvas
      ref={canvasRef}
      id="hero-particles"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
      aria-hidden="true"
    />
  );
}
