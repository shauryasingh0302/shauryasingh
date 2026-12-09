"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const mouseRadius = 200;
    const isDark = resolvedTheme === "dark";

    const particleColor = isDark ? "rgba(167, 243, 208, 0.4)" : "rgba(0, 0, 0, 0.15)";
    const lineColor = isDark ? "rgba(167, 243, 208, " : "rgba(0, 0, 0, ";

    const mouse = {
      x: -1000,
      y: -1000,
      clientX: -1000,
      clientY: -1000,
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.2;
        this.vy = (Math.random() - 0.5) * 1.2;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        if (this.x < 0) {
          this.x = 0;
          this.vx *= -1;
        } else if (this.x > width) {
          this.x = width;
          this.vx *= -1;
        }
        if (this.y < 0) {
          this.y = 0;
          this.vy *= -1;
        } else if (this.y > height) {
          this.y = height;
          this.vy *= -1;
        }

        // Mouse interaction (repel)
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouseRadius && mouse.x !== -1000 && distance > 0) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const force = (mouseRadius - distance) / mouseRadius;
          this.x += forceDirectionX * force * -5;
          this.y += forceDirectionY * force * -5;
        }

        this.x += this.vx;
        this.y += this.vy;
      }

      draw() {
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fillStyle = particleColor;
        ctx!.fill();
      }
    }

    const syncSize = (resetParticles: boolean) => {
      const parent = canvas.parentElement;
      const nextWidth = parent ? parent.clientWidth : window.innerWidth;
      const nextHeight = parent ? parent.clientHeight : window.innerHeight;
      if (!nextWidth || !nextHeight) return;

      const widthChanged = Math.abs(nextWidth - width) > 2;
      width = nextWidth;
      height = nextHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const currentIsMobile = width < 768;
      const targetCount = currentIsMobile ? 55 : 120;

      if (resetParticles || particles.length === 0 || (widthChanged && Math.abs(particles.length - targetCount) > 10)) {
        particles = [];
        for (let i = 0; i < targetCount; i++) {
          particles.push(new Particle());
        }
      } else {
        // Clamp existing particles instead of resetting on mobile address-bar resize
        for (const p of particles) {
          if (p.x > width) p.x = Math.random() * width;
          if (p.y > height) p.y = Math.random() * height;
        }
      }
    };

    const animate = () => {
      updateMousePosition();
      ctx.clearRect(0, 0, width, height);

      const currentIsMobile = width < 768;
      const currentConnectionDistance = currentIsMobile ? 105 : 150;

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;

          if (dx > currentConnectionDistance || dx < -currentConnectionDistance) continue;
          if (dy > currentConnectionDistance || dy < -currentConnectionDistance) continue;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < currentConnectionDistance) {
            const opacity = 1 - distance / currentConnectionDistance;
            ctx.beginPath();
            ctx.strokeStyle = `${lineColor}${opacity * 0.4})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    function updateMousePosition() {
      if (!canvas || mouse.clientX === -1000) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = mouse.clientX - rect.left;
      mouse.y = mouse.clientY - rect.top;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.clientX = e.clientX;
      mouse.clientY = e.clientY;
    };

    const handleTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.clientX = e.touches[0].clientX;
        mouse.clientY = e.touches[0].clientY;
      }
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.clientX = -1000;
      mouse.clientY = -1000;
    };

    syncSize(true);
    animate();

    const resizeObserver = new ResizeObserver(() => {
      syncSize(false);
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!animationFrameId) animate();
        } else {
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = 0;
          }
        }
      },
      { threshold: 0 }
    );

    observer.observe(canvas);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchstart", handleTouch, { passive: true });
    window.addEventListener("touchmove", handleTouch, { passive: true });
    window.addEventListener("touchend", handleMouseLeave);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      resizeObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchstart", handleTouch);
      window.removeEventListener("touchmove", handleTouch);
      window.removeEventListener("touchend", handleMouseLeave);
      window.removeEventListener("mouseleave", handleMouseLeave);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 w-full h-full pointer-events-none bg-background"
    />
  );
}
