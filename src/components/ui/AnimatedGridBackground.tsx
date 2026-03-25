"use client";

import { useEffect, useRef } from "react";

interface Particle {
  baseX: number;
  baseY: number;
  radius: number;
  opacity: number;
}

export default function AnimatedGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });

  const GRID_SPACING = 40;
  const PARTICLE_RADIUS = 1.5;
  const BASE_OPACITY = 0.2;
  const INTERACTION_RADIUS = 150;
  const INTERACTION_RADIUS_SQ = INTERACTION_RADIUS * INTERACTION_RADIUS;
  const OPACITY_BOOST = 0.6;
  const RADIUS_BOOST = 2.5;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const createParticles = (width: number, height: number) => {
      const particles: Particle[] = [];
      const cols = Math.ceil(width / GRID_SPACING) + 1;
      const rows = Math.ceil(height / GRID_SPACING) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          particles.push({
            baseX: i * GRID_SPACING,
            baseY: j * GRID_SPACING,
            radius: PARTICLE_RADIUS,
            opacity: BASE_OPACITY,
          });
        }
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

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null };
    };

    const animate = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        animationFrameId.current = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;
      const { x: mx, y: my } = mouseRef.current;

      // Draw grid lines first
      ctx.strokeStyle = "rgba(0, 0, 0, 0.04)";
      ctx.lineWidth = 1;
      const cols = Math.ceil(canvas.width / GRID_SPACING) + 1;
      const rows = Math.ceil(canvas.height / GRID_SPACING) + 1;

      for (let i = 0; i < cols; i++) {
        ctx.beginPath();
        ctx.moveTo(i * GRID_SPACING, 0);
        ctx.lineTo(i * GRID_SPACING, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < rows; j++) {
        ctx.beginPath();
        ctx.moveTo(0, j * GRID_SPACING);
        ctx.lineTo(canvas.width, j * GRID_SPACING);
        ctx.stroke();
      }

      // Draw particles and connections near mouse
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let interactionFactor = 0;

        if (mx !== null && my !== null) {
          const dx = p.baseX - mx;
          const dy = p.baseY - my;
          const distSq = dx * dx + dy * dy;

          if (distSq < INTERACTION_RADIUS_SQ) {
            const dist = Math.sqrt(distSq);
            interactionFactor = 1 - dist / INTERACTION_RADIUS;
            interactionFactor = interactionFactor * interactionFactor;
          }
        }

        const currentOpacity = Math.min(1, BASE_OPACITY + interactionFactor * OPACITY_BOOST);
        const currentRadius = p.radius + interactionFactor * RADIUS_BOOST;

        ctx.beginPath();
        ctx.fillStyle = `rgba(0, 0, 0, ${currentOpacity})`;
        ctx.arc(p.baseX, p.baseY, currentRadius, 0, Math.PI * 2);
        ctx.fill();

        // Draw connections to nearby particles when near mouse
        if (interactionFactor > 0) {
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const pdx = p.baseX - p2.baseX;
            const pdy = p.baseY - p2.baseY;
            const pdist = Math.sqrt(pdx * pdx + pdy * pdy);

            if (pdist <= GRID_SPACING * 1.5) {
              let p2Factor = 0;
              if (mx !== null && my !== null) {
                const d2x = p2.baseX - mx;
                const d2y = p2.baseY - my;
                const d2sq = d2x * d2x + d2y * d2y;
                if (d2sq < INTERACTION_RADIUS_SQ) {
                  p2Factor = 1 - Math.sqrt(d2sq) / INTERACTION_RADIUS;
                  p2Factor = p2Factor * p2Factor;
                }
              }

              const maxFactor = Math.max(interactionFactor, p2Factor);
              if (maxFactor > 0.05) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 0, 0, ${0.03 + maxFactor * 0.25})`;
                ctx.lineWidth = 1;
                ctx.moveTo(p.baseX, p.baseY);
                ctx.lineTo(p2.baseX, p2.baseY);
                ctx.stroke();
              }
            }
          }
        }
      }

      animationFrameId.current = requestAnimationFrame(animate);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove as EventListener);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    // Also listen on window for mouse moves (since canvas has pointer-events: auto)
    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove as EventListener);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ pointerEvents: "auto" }}
      />
      {/* Fade to white at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white pointer-events-none" />
    </>
  );
}
