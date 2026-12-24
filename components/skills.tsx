"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import { skillGroups } from "@/lib/data";
import { SectionHeading } from "@/components/reveal";

/* ── config ── */
const cfg: Record<string, { glow: string; color: string; rgb: string }> = {
  ai:         { glow: "#8b5cf6", color: "text-violet-400",  rgb: "139,92,246"   },
  languages:  { glow: "#22d3ee", color: "text-cyan-400",    rgb: "34,211,238"   },
  frontend:   { glow: "#3b82f6", color: "text-blue-400",    rgb: "59,130,246"   },
  ui:         { glow: "#ec4899", color: "text-pink-400",    rgb: "236,72,153"   },
  backend:    { glow: "#10b981", color: "text-emerald-400", rgb: "16,185,129"   },
  tools:      { glow: "#f97316", color: "text-orange-400",  rgb: "249,115,22"   },
  assistants: { glow: "#a855f7", color: "text-purple-400",  rgb: "168,85,247"   },
  cloud:      { glow: "#0ea5e9", color: "text-sky-400",     rgb: "14,165,233"   },
};

const totalSkills = skillGroups.reduce((s, g) => s + g.items.length, 0);

/* ── build flat skill list with 3D sphere positions ── */
interface SkillNode {
  label: string;
  group: string;
  x: number; y: number; z: number; // unit sphere
  screenX: number; screenY: number; screenZ: number;
  scale: number; alpha: number;
}

function buildNodes(): SkillNode[] {
  const nodes: SkillNode[] = [];
  let idx = 0;
  const total = skillGroups.reduce((s, g) => s + g.items.length, 0);
  skillGroups.forEach((g) => {
    g.items.forEach((item) => {
      // golden-ratio sphere distribution
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / total);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      nodes.push({
        label: item, group: g.id,
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        screenX: 0, screenY: 0, screenZ: 0,
        scale: 1, alpha: 1,
      });
      idx++;
    });
  });
  return nodes;
}

/* ── count-up ── */
function CountUp({ to }: { to: number }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / 1200, 1);
          setV(Math.round(p * to));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{v}</span>;
}

/* ── main sphere canvas ── */
function SkillSphere({ onSelect }: { onSelect: (node: SkillNode) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef  = useRef<SkillNode[]>(buildNodes());
  const rotX = useRef(0.3);
  const rotY = useRef(0);
  const velX = useRef(0);
  const velY = useRef(0.004);
  const drag = useRef<{ active: boolean; lx: number; ly: number }>({ active: false, lx: 0, ly: 0 });
  const raf  = useRef<number>(0);
  const hoveredRef = useRef<SkillNode | null>(null);
  const reduce = useReducedMotion();

  const project = useCallback((node: SkillNode, cx: number, cy: number, r: number, fov: number) => {
    // rotate around Y then X
    const cosY = Math.cos(rotY.current), sinY = Math.sin(rotY.current);
    const cosX = Math.cos(rotX.current), sinX = Math.sin(rotX.current);
    const x1 = node.x * cosY - node.z * sinY;
    const z1 = node.x * sinY + node.z * cosY;
    const y1 = node.y * cosX - z1 * sinX;
    const z2 = node.y * sinX + z1 * cosX;
    const scale = fov / (fov - z2 * r);
    node.screenX = cx + x1 * r * scale;
    node.screenY = cy + y1 * r * scale;
    node.screenZ = z2;
    node.scale   = scale;
    node.alpha   = Math.max(0.3, (z2 + 1) / 2);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;

    const resize = () => {
      const w = canvas.parentElement?.clientWidth ?? 600;
      canvas.width  = w;
      canvas.height = Math.min(w * 0.75, 520);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);
    let inView = false;

    const draw = () => {
      if (!inView || document.hidden) return;
      const { width: W, height: H } = canvas;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2;
      const r  = Math.min(W, H) * 0.38;
      const fov = r * 3.5;
      const isDark = document.documentElement.classList.contains("dark");

      // auto-rotate
      if (!drag.current.active) {
        rotY.current += velY.current;
        rotX.current += velX.current;
        velX.current *= 0.98;
        velY.current = velY.current * 0.995 + 0.004 * 0.005;
      }

      // project all nodes
      nodesRef.current.forEach((n) => project(n, cx, cy, r, fov));

      // sort back-to-front
      const sorted = [...nodesRef.current].sort((a, b) => a.screenZ - b.screenZ);

      // light mode: subtle white bg so text pops
      if (!isDark) {
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.05, 0, Math.PI * 2);
        ctx.fill();
      }

      // draw sphere wireframe rings
      const ringCount = 6;
      for (let i = 0; i < ringCount; i++) {
        const angle = (i / ringCount) * Math.PI;
        const ry = Math.cos(angle) * r;
        const rx = Math.sin(angle) * r;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, Math.abs(ry * 0.28), rotY.current + (i * Math.PI) / ringCount, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? "rgba(129,140,248,0.16)" : "rgba(99,102,241,0.25)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      // equator
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r * 0.28, 0, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? "rgba(129,140,248,0.2)" : "rgba(99,102,241,0.3)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // draw nodes
      sorted.forEach((n) => {
        const c = cfg[n.group];
        const isHov = hoveredRef.current === n;
        const fontSize = Math.round((isHov ? 13 : 11) * n.scale);
        ctx.font = `${isHov ? "700" : "500"} ${fontSize}px ui-monospace, monospace`;
        ctx.globalAlpha = isHov ? 1 : isDark ? n.alpha * 0.95 : Math.max(0.45, n.alpha);

        if (isHov) {
          // glow pill
          const tw = ctx.measureText(n.label).width;
          const pw = tw + 16, ph = fontSize + 10;
          const px = n.screenX - pw / 2, py = n.screenY - ph / 2;
          ctx.shadowColor = c.glow;
          ctx.shadowBlur  = 18;
          ctx.fillStyle   = isDark ? "rgba(14,17,32,0.92)" : "rgba(255,255,255,0.96)";
          ctx.beginPath();
          ctx.roundRect(px, py, pw, ph, ph / 2);
          ctx.fill();
          ctx.strokeStyle = c.glow;
          ctx.lineWidth   = 1.5;
          ctx.stroke();
          ctx.shadowBlur  = 0;
          ctx.fillStyle   = c.glow;
        } else {
          if (isDark) {
            ctx.fillStyle = `rgba(${c.rgb},${0.5 + n.alpha * 0.5})`;
          } else {
            // darker saturated color for light mode
            const darkFactor = 0.65;
            const [r1, g1, b1] = c.rgb.split(",").map(Number);
            ctx.fillStyle = `rgba(${Math.round(r1*darkFactor)},${Math.round(g1*darkFactor)},${Math.round(b1*darkFactor)},${0.75 + n.alpha * 0.25})`;
          }
          ctx.shadowBlur = 0;
        }

        ctx.textAlign    = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.label, n.screenX, n.screenY);
        ctx.globalAlpha = 1;
      });

      // center core glow
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 0.18);
      grad.addColorStop(0, isDark ? "rgba(99,102,241,0.18)" : "rgba(99,102,241,0.15)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
      ctx.fill();

      raf.current = requestAnimationFrame(draw);
    };

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !reduce && !document.hidden) draw();
      else cancelAnimationFrame(raf.current);
    }, { threshold: 0 });
    visibility.observe(canvas);
    const onVisibilityChange = () => {
      if (document.hidden) cancelAnimationFrame(raf.current);
      else if (inView && !reduce) draw();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (reduce) {
      // static render once
      nodesRef.current.forEach((n) => {
        const cx = canvas.width / 2, cy = canvas.height / 2;
        project(n, cx, cy, Math.min(canvas.width, canvas.height) * 0.38, 400);
      });
    }

    return () => {
      cancelAnimationFrame(raf.current);
      ro.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [project, reduce]);

  // mouse interaction
  const getHit = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    return nodesRef.current.find((n) => {
      const dx = n.screenX - mx, dy = n.screenY - my;
      return Math.sqrt(dx * dx + dy * dy) < 28 * n.scale;
    }) ?? null;
  };

  const onMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (drag.current.active) {
      const dx = e.clientX - drag.current.lx;
      const dy = e.clientY - drag.current.ly;
      velY.current = dx * 0.005;
      velX.current = dy * 0.005;
      rotY.current += dx * 0.005;
      rotX.current += dy * 0.005;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
    }
    const hit = getHit(e);
    hoveredRef.current = hit;
    if (canvasRef.current) canvasRef.current.style.cursor = hit ? "pointer" : "grab";
  };

  return (
    <div className="relative w-full">
      <canvas
        ref={canvasRef}
        className="block w-full rounded-3xl"
        style={{ cursor: "grab" }}
        onMouseDown={(e) => { drag.current = { active: true, lx: e.clientX, ly: e.clientY }; }}
        onMouseUp={() => { drag.current.active = false; }}
        onMouseLeave={() => { drag.current.active = false; hoveredRef.current = null; }}
        onMouseMove={onMouseMove}
        onClick={(e) => { const hit = getHit(e); if (hit) onSelect(hit); }}
        onTouchStart={(e) => {
          const t = e.touches[0];
          drag.current = { active: true, lx: t.clientX, ly: t.clientY };
        }}
        onTouchMove={(e) => {
          const t = e.touches[0];
          const dx = t.clientX - drag.current.lx, dy = t.clientY - drag.current.ly;
          velY.current = dx * 0.005; velX.current = dy * 0.005;
          rotY.current += dx * 0.005; rotX.current += dy * 0.005;
          drag.current.lx = t.clientX; drag.current.ly = t.clientY;
        }}
        onTouchEnd={() => { drag.current.active = false; }}
      />
      {/* hint */}
      <p className="mt-1 pb-3 text-center font-mono text-[10px] uppercase tracking-widest text-muted opacity-60 pointer-events-none">
        drag to rotate · tap a skill
      </p>
    </div>
  );
}

/* ── skill tabs panel ── */
function SkillTabs() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  // auto-cycle every 2.5s unless paused
  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setActiveIdx((i) => (i + 1) % skillGroups.length), 2500);
    return () => clearInterval(id);
  }, [paused, reduce]);

  const group = skillGroups[activeIdx];
  const c = cfg[group.id];

  return (
    <div
      className="mt-8 rounded-3xl border border-line glass-card overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* tab bar */}
      <div className="grid grid-cols-2 border-b border-line sm:flex sm:flex-wrap">
        {skillGroups.map((g, i) => {
          const active = i === activeIdx;
          return (
            <button
              key={g.id}
              onClick={() => { setActiveIdx(i); setPaused(true); }}
              className={`relative min-w-0 flex items-center gap-1.5 px-3 py-3 text-left font-mono text-[10px] transition-colors sm:flex-shrink-0 sm:px-4 sm:text-xs ${
                active ? cfg[g.id].color : "text-muted hover:text-ink"
              }`}
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: cfg[g.id].glow }} />
              {g.label}
              <span className="opacity-50">·{g.items.length}</span>
              {active && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                  style={{ background: cfg[g.id].glow }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* skills grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={group.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="p-5 flex flex-wrap gap-2"
        >
          {group.items.map((item) => (
            <span
              key={item}
              className={`rounded-full border px-3 py-1.5 text-sm font-mono transition-all hover:scale-105 ${c.color}`}
              style={{
                borderColor: `rgba(${c.rgb},0.35)`,
                background: `rgba(${c.rgb},0.08)`,
                boxShadow: `0 0 10px rgba(${c.rgb},0.12)`,
              }}
            >
              {item}
            </span>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* progress bar */}
      {!paused && !reduce && (
        <motion.div
          key={`${group.id}-bar`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2.5, ease: "linear" }}
          className="h-[2px] origin-left"
          style={{ background: c.glow }}
        />
      )}
    </div>
  );
}

export function Skills() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<SkillNode | null>(null);

  return (
    <section id="skills" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">

      {/* heading + stats */}
      <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <SectionHeading index="04" kicker="Skills" title="A working set, plus the AI layer still being built." />
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, margin: "-4% 0px -4% 0px" }}
          transition={{ duration: 0.45 }}
          className="flex w-full items-stretch justify-center gap-px rounded-2xl border border-line glass-card overflow-hidden sm:w-auto"
        >
          {[
            { value: totalSkills, label: "Technologies", color: "text-accent" },
            { value: skillGroups.length, label: "Categories", color: "text-pine" },
          ].map(({ value, label, color }) => (
            <div key={label} className="flex min-w-0 flex-1 flex-col items-center px-3 py-3 sm:flex-none sm:px-6">
              <span className={`font-display text-3xl font-bold ${color}`}>
                {reduce ? value : <CountUp to={value} />}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* tabbed skill browser */}
      <SkillTabs />

      {/* sphere */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, margin: "-4% 0px -4% 0px" }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-8 rounded-3xl border border-line glass-card overflow-hidden"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(99,102,241,0.06) 0%, transparent 70%)" }}
      >
        <SkillSphere onSelect={setSelected} />
      </motion.div>

      {/* selected skill panel */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-col items-start gap-4 rounded-2xl border border-line glass-card p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
            style={{ boxShadow: `0 0 32px rgba(${cfg[selected.group].rgb},0.25)` }}
          >
            <div className="flex min-w-0 flex-wrap items-center gap-3 sm:gap-4">
              <span className={`max-w-full break-words text-2xl font-display font-bold sm:text-3xl ${cfg[selected.group].color}`}>{selected.label}</span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Category</p>
                <p className={`font-semibold text-sm ${cfg[selected.group].color}`}>
                  {skillGroups.find((g) => g.id === selected.group)?.label}
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="rounded-full border border-line px-3 py-1 text-xs text-muted hover:text-ink transition-colors"
            >
              ✕ close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
