'use client';

import React, { useEffect, useRef } from 'react';

export const SnowParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const particleCount = Math.min(width > 768 ? 45 : 25, 60);
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      density: Math.random() * 0.8 + 0.2,
      opacity: Math.random() * 0.4 + 0.15,
      wind: Math.random() * 0.4 - 0.2,
    }));

    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      angle += 0.005;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += Math.cos(angle + p.density) + 0.4 + p.radius / 3;
        p.x += Math.sin(angle) * 0.6 + p.wind;

        if (p.x > width + 5 || p.x < -5 || p.y > height) {
          p.x = Math.random() * width;
          p.y = -5;
        }

        ctx.beginPath();
        ctx.fillStyle = `rgba(200, 225, 255, ${p.opacity})`;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2, false);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-70"
      aria-hidden="true"
    />
  );
};
