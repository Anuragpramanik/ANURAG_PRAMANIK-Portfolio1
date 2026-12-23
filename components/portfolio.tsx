"use client";

import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import IconButton from "@mui/material/IconButton";
import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { SiteHeader } from "@/components/header";
import { Hero } from "@/components/hero";
import { Learning } from "@/components/learning";
import { Path } from "@/components/path";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Ticker } from "@/components/ticker";
import { Assemble4D } from "@/components/reveal";
import { nav, profile } from "@/lib/data";

function Glow() {
  const [point, setPoint] = useState({ x: -400, y: -400 });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;
    const move = (event: PointerEvent) => {
      setPoint({ x: event.clientX - 180, y: event.clientY - 180 });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-0 h-[360px] w-[360px] rounded-full opacity-80"
        style={{
          transform: `translate(${point.x}px, ${point.y}px)`,
          background: "radial-gradient(circle, var(--glow), transparent 68%)",
        }}
      />
      <div aria-hidden className="world-orbit">
        <span className="world-orbit__ring world-orbit__ring--a" />
        <span className="world-orbit__ring world-orbit__ring--b" />
        <span className="world-orbit__ring world-orbit__ring--c" />
      </div>
      {/* Aurora orbs */}
      <div aria-hidden className="aurora-orb w-[600px] h-[600px] opacity-20" style={{ top: "-10%", left: "-10%", background: "radial-gradient(circle, rgba(99,102,241,0.6), rgba(34,211,238,0.3), transparent 70%)" }} />
      <div aria-hidden className="aurora-orb w-[500px] h-[500px] opacity-15" style={{ top: "40%", right: "-15%", background: "radial-gradient(circle, rgba(236,72,153,0.4), rgba(129,140,248,0.3), transparent 70%)", animationDelay: "-4s" }} />
      <div aria-hidden className="aurora-orb w-[400px] h-[400px] opacity-10" style={{ bottom: "10%", left: "30%", background: "radial-gradient(circle, rgba(34,211,238,0.5), rgba(99,102,241,0.2), transparent 70%)", animationDelay: "-8s" }} />
    </>
  );
}

function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const mobile = window.innerWidth < 768;
    const COUNT  = mobile ? 28 : 55;
    const LINK   = mobile ? 80 : 110;

    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * (mobile ? 1.4 : 1.8) + 0.4,
      vx: (Math.random() - 0.5) * (mobile ? 0.22 : 0.28),
      vy: (Math.random() - 0.5) * (mobile ? 0.22 : 0.28),
      hue: Math.random() > 0.5 ? 240 : 190,
      alpha: Math.random() * 0.45 + 0.12,
    }));

    let raf: number;
    let lastFrame = 0;
    const draw = (time: number) => {
      if (time - lastFrame < 33) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastFrame = time;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.classList.contains("dark");
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},80%,${isDark ? 70 : 45}%,${p.alpha})`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `hsla(240,70%,${isDark ? 70 : 40}%,${0.06 * (1 - dist / LINK)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-60"
    />
  );
}

function AnimatedGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SIZE = 68;
    let offset = 0;
    let raf: number;
    let lastFrame = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      if (time - lastFrame < 33) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastFrame = time;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      const alpha = isDark ? 0.22 : 0.16;
      ctx.lineWidth = 1;

      const shift = offset % SIZE;
      let lineIndex = 0;

      // indigo→cyan→green→pink→black→transparent cycle per line
      const colors: [number,number,number][] = [
        [99,102,241],   // indigo
        [34,211,238],   // cyan
        [34,197,94],    // green
        [236,72,153],   // pink
        [0,0,0],        // black
      ];

      for (let x = -SIZE + shift; x < width + SIZE; x += SIZE) {
        const t = (offset * 0.008 + lineIndex * 0.35) % colors.length;
        const ci = Math.floor(t);
        const cf = t - ci;
        const [r1,g1,b1] = colors[ci % colors.length];
        const [r2,g2,b2] = colors[(ci + 1) % colors.length];
        const r = Math.round(r1 + (r2 - r1) * cf);
        const g = Math.round(g1 + (g2 - g1) * cf);
        const b = Math.round(b1 + (b2 - b1) * cf);
        const a = 0.05 + Math.abs(Math.sin(offset * 0.015 + lineIndex * 0.4)) * alpha;
        ctx.strokeStyle = `rgba(${r},${g},${b},${a})`;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
        lineIndex++;
      }
      for (let y = -SIZE + shift; y < height + SIZE; y += SIZE) {
        const t = (offset * 0.008 + lineIndex * 0.35) % colors.length;
        const ci = Math.floor(t);
        const cf = t - ci;
        const [r1,g1,b1] = colors[ci % colors.length];
        const [r2,g2,b2] = colors[(ci + 1) % colors.length];
        const r = Math.round(r1 + (r2 - r1) * cf);
        const g = Math.round(g1 + (g2 - g1) * cf);
        const b = Math.round(b1 + (b2 - b1) * cf);
        const a = 0.05 + Math.abs(Math.sin(offset * 0.015 + lineIndex * 0.4)) * alpha;
        ctx.strokeStyle = `rgba(${r},${g},${b},${a})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
        lineIndex++;
      }

      const grad = ctx.createRadialGradient(width / 2, 0, 0, width / 2, 0, height * 0.72);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(0.55, "rgba(0,0,0,0)");
      grad.addColorStop(1, isDark ? "rgba(8,11,20,1)" : "rgba(240,242,255,1)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      offset += 0.3;
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[48rem] w-full"
    />
  );
}

export function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  const [active, setActive] = useState("about");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.25;
      const nodes = nav
        .map((item) => document.getElementById(item.id))
        .filter((node): node is HTMLElement => Boolean(node));

      let current = nodes[0]?.id ?? "about";
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= threshold) {
          current = node.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative isolate" style={{ overflowX: "clip" }}>
      <Glow />
      <FloatingParticles />
      <AnimatedGrid />
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-accent"
      />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
      >
        Skip to content
      </a>
      <SiteHeader active={active} />
      <main>
        <Hero />
        <Ticker />
        <Assemble4D animateChildren={false}><About /></Assemble4D>
        <Assemble4D><Experience /></Assemble4D>
        <Assemble4D><Projects /></Assemble4D>
        <Assemble4D><Skills /></Assemble4D>
        <Assemble4D><Learning /></Assemble4D>
        <Assemble4D><Path /></Assemble4D>
        <Assemble4D><Contact /></Assemble4D>
      </main>
      <footer className="border-t border-line px-4 py-8 sm:px-6 glass-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="neon-text-cyan">
            {profile.name} · {profile.role}
          </p>
          <p className="flex items-center gap-1.5">
            <span>&#169; 2026 {profile.name}. All rights reserved.</span>
            <span className="opacity-40">·</span>
          </p>
        </div>
      </footer>
      {showTop ? (
        <IconButton
          aria-label="Back to top"
          component="a"
          href="#top"
          color="inherit"
          className="!fixed !right-4 !bottom-4 !z-40 !border !border-line !bg-card sm:!right-6"
        >
          <KeyboardArrowUpIcon />
        </IconButton>
      ) : null}
    </div>
  );
}
