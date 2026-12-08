import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const handleMouseMove = (e: MouseEvent) => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest('a, button, input, textarea, [role="button"]'));
      ring.style.width = isInteractive ? '44px' : '34px';
      ring.style.height = isInteractive ? '44px' : '34px';
    };

    const handleMouseLeave = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        id="cursor-dot"
        className="cursor-dot hidden lg:block opacity-0"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        id="cursor-ring"
        className="cursor-ring hidden lg:block opacity-0"
        aria-hidden="true"
      />
    </>
  );
}
