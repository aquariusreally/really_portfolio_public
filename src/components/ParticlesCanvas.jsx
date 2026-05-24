import React, { useEffect, useRef } from 'react';

export default function ParticlesCanvas({ className = '', count = 80, maxLineDist = 140 }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const pointer = useRef({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: true });
    let width = 0, height = 0, dpr = Math.max(1, window.devicePixelRatio || 1);
    let particles = [];
    let running = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const rand = (min, max) => Math.random() * (max - min) + min;

    const init = () => {
      const isMobile = Math.min(window.innerWidth, window.innerHeight) < 640;
      const N = isMobile ? Math.floor(count * 0.6) : count;
      particles = new Array(N).fill(0).map(() => ({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-0.2, 0.2),
        vy: rand(-0.2, 0.2),
        r: rand(1.2, 2.6)
      }));
    };

    const step = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      for (let p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));
      }

      const md = maxLineDist;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < md) {
            const alpha = 1 - dist / md;
            ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      for (let p of particles) {
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pointer.current.x !== null) {
        for (let p of particles) {
          const dx = pointer.current.x - p.x;
          const dy = pointer.current.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160) {
            p.vx += (dx / dist) * 0.02;
            p.vy += (dy / dist) * 0.02;
          }
        }
      }

      rafRef.current = requestAnimationFrame(step);
    };

    const onPointerMove = e => {
      const rect = canvas.getBoundingClientRect();
      pointer.current.x = e.clientX - rect.left;
      pointer.current.y = e.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointer.current.x = null;
      pointer.current.y = null;
    };

    const onResize = () => {
      resize();
      init();
    };

    resize();
    init();
    step();

    window.addEventListener('resize', onResize);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [count, maxLineDist]);

  return <canvas ref={canvasRef} className={`particles ${className}`} />;
}