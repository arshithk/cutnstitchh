"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const DISPLAY_DURATION_MS = 8000;
const FADE_OUT_MS = 1400;

interface Snowflake {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  wobble: number;
  gold: boolean;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

const LIGHT_COLORS = ["#f6d56a", "#ff4d5e", "#34d399", "#fef3c7", "#d4af37", "#ff6b6b"];

export default function FestiveIntroTheme() {
  const [phase, setPhase] = useState<"idle" | "active" | "fading" | "done">("idle");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const doneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Trigger 8-second festive theme on homepage open, then gracefully melt away
  useEffect(() => {
    setPhase("active");

    fadeTimerRef.current = setTimeout(() => {
      setPhase("fading");
    }, DISPLAY_DURATION_MS - FADE_OUT_MS);

    doneTimerRef.current = setTimeout(() => {
      setPhase("done");
    }, DISPLAY_DURATION_MS);

    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
    };
  }, []);

  // Subtle snowfall + golden New Year starburst sparks on lightweight canvas
  useEffect(() => {
    if (phase !== "active" && phase !== "fading") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Seed gentle snowflakes & warm gold dust
    const flakeCount = width < 640 ? 42 : 78;
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => {
      const gold = Math.random() < 0.28;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: gold ? 1.2 + Math.random() * 2.2 : 1.4 + Math.random() * 2.8,
        vx: (Math.random() - 0.5) * 0.45,
        vy: gold ? 0.5 + Math.random() * 0.9 : 0.7 + Math.random() * 1.45,
        alpha: gold ? 0.55 + Math.random() * 0.4 : 0.35 + Math.random() * 0.45,
        wobble: Math.random() * Math.PI * 2,
        gold,
      };
    });

    // Subtle luxury New Year firework bursts
    const particles: FireworkParticle[] = [];
    const burstColors = ["#f6d56a", "#fde68a", "#d4af37", "#ffffff", "#f87171", "#6ee7b7"];

    const spawnBurst = (cx: number, cy: number) => {
      const count = width < 640 ? 22 : 34;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = 1.4 + Math.random() * 2.6;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.014 + Math.random() * 0.012,
          size: 1.5 + Math.random() * 2.0,
          color: burstColors[Math.floor(Math.random() * burstColors.length)],
        });
      }
    };

    // Initial celebratory bursts
    const burstTimers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => spawnBurst(width * 0.18, height * 0.24), 250),
      setTimeout(() => spawnBurst(width * 0.82, height * 0.22), 650),
      setTimeout(() => spawnBurst(width * 0.5, height * 0.18), 1600),
      setTimeout(() => spawnBurst(width * 0.25, height * 0.34), 3100),
      setTimeout(() => spawnBurst(width * 0.76, height * 0.32), 4100),
      setTimeout(() => spawnBurst(width * 0.45, height * 0.22), 5400),
    ];

    let tick = 0;
    const render = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Draw snowflakes & golden sparkles
      for (const f of flakes) {
        f.wobble += 0.02;
        f.x += f.vx + Math.sin(f.wobble) * 0.45;
        f.y += f.vy;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (f.gold) {
          const shimmer = 0.5 + 0.5 * Math.sin(tick * 5 + f.wobble);
          ctx.fillStyle = `rgba(246, 213, 106, ${(f.alpha * shimmer).toFixed(3)})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = "rgba(212, 175, 55, 0.75)";
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha.toFixed(3)})`;
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(255, 255, 255, 0.35)";
        }
        ctx.fill();
      }

      // Reset shadow blur for crisp firework sparks
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy = p.vy * 0.97 + 0.04;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      burstTimers.forEach(clearTimeout);
      window.removeEventListener("resize", resize);
    };
  }, [phase]);

  if (phase === "idle" || phase === "done") return null;

  const isVisible = phase === "active";
  const bulbCount = 18;

  return (
    <AnimatePresence>
      <motion.div
        key="festive-intro-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: isVisible ? 0.65 : FADE_OUT_MS / 1000, ease: "easeInOut" }}
        aria-label="Christmas and New Year 2027 festive greeting"
        className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
      >
        {/* Subtle atmospheric edge vignette that merges gracefully with the dark/gold site */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 0% 0%, rgba(185,28,28,0.28) 0%, transparent 45%), radial-gradient(ellipse at 100% 0%, rgba(5,150,105,0.26) 0%, transparent 45%), radial-gradient(ellipse at 50% 100%, rgba(212,175,55,0.16) 0%, transparent 50%)",
          }}
        />

        {/* Delicate string of glowing festive fairy lights along the very top edge */}
        <div className="absolute inset-x-0 top-0 h-10 overflow-hidden">
          <svg
            viewBox="0 0 1440 44"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0,4 Q180,28 360,8 T720,10 T1080,10 T1440,6"
              fill="none"
              stroke="rgba(212,175,55,0.45)"
              strokeWidth="1.5"
            />
          </svg>
          <div className="absolute inset-x-0 top-0 flex items-start justify-around px-2">
            {Array.from({ length: bulbCount }).map((_, idx) => {
              const color = LIGHT_COLORS[idx % LIGHT_COLORS.length];
              const offsetY = idx % 3 === 1 ? "mt-3.5" : idx % 2 === 0 ? "mt-2" : "mt-1.5";
              return (
                <span
                  key={idx}
                  className={`${offsetY} h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5 animate-pulse`}
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 10px ${color}, 0 0 20px ${color}`,
                    animationDuration: `${1.2 + (idx % 4) * 0.35}s`,
                    animationDelay: `${(idx % 5) * 0.15}s`,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Falling snow & golden New Year sparks canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </motion.div>
    </AnimatePresence>
  );
}
