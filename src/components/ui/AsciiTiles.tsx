import React, { useEffect, useRef } from 'react';

interface AsciiTilesProps {
  className?: string;
}

const GLYPHS = ['·', '+', '×', 'E', 'D', 'X', '0', '1', ':', '/'];

/**
 * Interactive ASCII Tiles canvas rendered in soft neutral ink and warm amber for light surfaces.
 */
export const AsciiTiles: React.FC<AsciiTilesProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cell = 30;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth || 800;
      height = parent.clientHeight || 360;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const radius = 175;
      const time = reduceMotion ? 0 : t * 0.0012;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = c * cell + cell / 2;
          const cy = r * cell + cell / 2;
          const dx = cx - px;
          const dy = cy - py;
          const dist = Math.hypot(dx, dy);
          const wave = Math.sin(c * 0.35 + r * 0.25 + time) * 0.5 + 0.5;
          const proximity = Math.max(0, 1 - dist / radius);

          const glyphIdx =
            proximity > 0.25
              ? (c + r + Math.floor(time * 2)) % GLYPHS.length
              : (c * 3 + r * 7) % 3;

          if (proximity > 0.08) {
            ctx.fillStyle = `rgba(201, 148, 0, ${0.22 + proximity * 0.58})`;
          } else {
            ctx.fillStyle = `rgba(25, 25, 25, ${0.05 + wave * 0.055})`;
          }
          ctx.fillText(GLYPHS[glyphIdx], cx, cy);
        }
      }

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      pointerRef.current.x = -1000;
      pointerRef.current.y = -1000;
    };

    resize();
    rafId = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    canvas.parentElement?.addEventListener('pointermove', onMove, { passive: true });
    canvas.parentElement?.addEventListener('pointerleave', onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.parentElement?.removeEventListener('pointermove', onMove);
      canvas.parentElement?.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
