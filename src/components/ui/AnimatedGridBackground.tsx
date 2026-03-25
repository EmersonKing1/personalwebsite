"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
}

export default function AnimatedGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({
    x: null,
    y: null,
  });

  const PARTICLE_COUNT_FACTOR = 14000;
  const MAX_PARTICLES = 150;
  const CONNECT_DISTANCE = 120;
  const MOUSE_RADIUS = 160;
  const BASE_SPEED = 0.25;
  const DOT_GRID_SPACING = 20;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const createParticles = (width: number, height: number) => {
      const count = Math.min(
        MAX_PARTICLES,
        Math.floor((width * height) / PARTICLE_COUNT_FACTOR)
      );
      const particles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const baseRadius = Math.random() * 1.2 + 0.4;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * BASE_SPEED * 2,
          vy: (Math.random() - 0.5) * BASE_SPEED * 2,
          radius: baseRadius,
          baseRadius,
        });
      }
      particlesRef.current = particles;
    };

    const handleResize = () => {
      const container = canvas.parentElement;
      const width = container ? container.clientWidth : window.innerWidth;
      const height = container ? container.clientHeight : window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      createParticles(width, height);
    };

    // Track mouse globally so it works even over text/images above the canvas
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null };
    };

    const animate = () => {
      if (!ctx) return;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // Draw static dot grid
      const cols = Math.ceil(width / DOT_GRID_SPACING) + 1;
      const rows = Math.ceil(height / DOT_GRID_SPACING) + 1;
      const { x: mx, y: my } = mouseRef.current;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const dotX = i * DOT_GRID_SPACING;
          const dotY = j * DOT_GRID_SPACING;
          let dotOpacity = 0.08;
          let dotRadius = 0.8;

          // Brighten dots near mouse
          if (mx !== null && my !== null) {
            const dx = dotX - mx;
            const dy = dotY - my;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < MOUSE_RADIUS) {
              const factor = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
              dotOpacity += factor * 0.2;
              dotRadius += factor * 0.6;
            }
          }

          ctx.beginPath();
          ctx.fillStyle = `rgba(0, 0, 0, ${dotOpacity})`;
          ctx.arc(dotX, dotY, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const particles = particlesRef.current;

      // Update particle positions
      for (const p of particles) {
        if (mx !== null && my !== null) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_RADIUS) {
            const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
            p.vx += (dx / dist) * force * 0.015;
            p.vy += (dy / dist) * force * 0.015;
            p.radius = p.baseRadius + force * 1.5;
          } else {
            p.radius += (p.baseRadius - p.radius) * 0.05;
          }
        } else {
          p.radius += (p.baseRadius - p.radius) * 0.05;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.995;
        p.vy *= 0.995;

        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed < BASE_SPEED * 0.3) {
          p.vx += (Math.random() - 0.5) * 0.04;
          p.vy += (Math.random() - 0.5) * 0.04;
        }

        if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx); }
        if (p.x > width) { p.x = width; p.vx = -Math.abs(p.vx); }
        if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy); }
        if (p.y > height) { p.y = height; p.vy = -Math.abs(p.vy); }
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECT_DISTANCE) {
            let opacity = (1 - dist / CONNECT_DISTANCE) * 0.08;

            if (mx !== null && my !== null) {
              const midX = (particles[i].x + particles[j].x) / 2;
              const midY = (particles[i].y + particles[j].y) / 2;
              const mouseDist = Math.sqrt(
                (midX - mx) ** 2 + (midY - my) ** 2
              );
              if (mouseDist < MOUSE_RADIUS) {
                const mouseFactor =
                  (MOUSE_RADIUS - mouseDist) / MOUSE_RADIUS;
                opacity += mouseFactor * 0.15;
              }
            }

            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 0, 0, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        let opacity = 0.2;

        if (mx !== null && my !== null) {
          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_RADIUS) {
            opacity += ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 0.4;
          }
        }

        ctx.beginPath();
        ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId.current = requestAnimationFrame(animate);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (animationFrameId.current)
        cancelAnimationFrame(animationFrameId.current);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      {/* Fade to white at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white pointer-events-none" />
    </>
  );
}
