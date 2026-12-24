"use client";

import {
  motion, useReducedMotion, useMotionValue, useSpring,
  useTransform, AnimatePresence,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";

const variants = {
  fadeUp:    { hidden: { opacity: 0, y: 48, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1 } },
  zoomIn:    { hidden: { opacity: 0, scale: 0.84 },         visible: { opacity: 1, scale: 1 }        },
  fadeLeft:  { hidden: { opacity: 0, x: -48, scale: 0.95 }, visible: { opacity: 1, x: 0, scale: 1 } },
  fadeRight: { hidden: { opacity: 0, x: 48,  scale: 0.95 }, visible: { opacity: 1, x: 0, scale: 1 } },
  cornerLeft:  { hidden: { opacity: 0, x: -72, y: 42, rotate: -3, scale: 0.94 }, visible: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 } },
  cornerRight: { hidden: { opacity: 0, x: 112, y: 56, rotate: 4, scale: 0.92 }, visible: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 } },
  flipUp:    { hidden: { opacity: 0, y: 48, scale: 0.92 },  visible: { opacity: 1, y: 0, scale: 1 } },
};

/* ── Reveal ── */
export function Reveal({
  children, className, delay = 0, variant = "fadeUp", style,
}: {
  children: React.ReactNode; className?: string;
  delay?: number; variant?: keyof typeof variants; style?: React.CSSProperties;
}) {
  const reduce = useReducedMotion();
  const v = variants[variant];
  return (
    <motion.div
      className={className}
      style={{ transformStyle: "preserve-3d", ...style }}
      initial={reduce ? false : v.hidden}
      whileInView={v.visible}
      viewport={{ once: false, margin: "-4% 0px -4% 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ── CardHover — pointer tilt on desktop and touch ── */
export function CardHover({
  children, className, style,
}: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [8, -8]),  { stiffness: 280, damping: 28 });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]),  { stiffness: 280, damping: 28 });
  const glowX   = useTransform(rawX, [-0.5, 0.5], [0, 100]);
  const glowY   = useTransform(rawY, [-0.5, 0.5], [0, 100]);
  const glowBackground = useTransform(
    [glowX, glowY],
    ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.11) 0%, transparent 60%)`
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !ref.current || (e.pointerType === "touch" && !e.buttons)) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top)  / rect.height - 0.5);
  };
  const onLeave = () => { rawX.set(0); rawY.set(0); };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        transformStyle: "preserve-3d",
        rotateX: reduce ? 0 : rotateX,
        rotateY: reduce ? 0 : rotateY,
        ...style,
      }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerUp={onLeave}
      whileHover={reduce ? undefined : { scale: 1.03, z: 20 }}
      whileTap={reduce ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
    >
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-10"
          style={{
            background: glowBackground,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

/* ── 4D SELF-ASSEMBLY ──────────────────────────────────────────────────────
   Works on both mobile and desktop:
   • Scan beam sweeps top→bottom
   • Section assembles from blur+scale+rotate
   • Burst particles explode from center
   • Chromatic flash fades out
   • Child elements stagger in with materialise animation
   ─────────────────────────────────────────────────────────────────────── */
export function Assemble4D({
  children, className, animateChildren = true,
}: {
  children: React.ReactNode; className?: string; animateChildren?: boolean;
}) {
  const ref      = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animateChildrenRef = useRef(animateChildren);
  const reduce   = useReducedMotion();
  const [triggered, setTriggered] = useState(false);
  const [showBeam, setShowBeam]   = useState(false);
  const [mobile, setMobile] = useState(false);
  const wasInView = useRef(false);

  useEffect(() => {
    animateChildrenRef.current = animateChildren;
  }, [animateChildren]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  /* replay the 4D sequence whenever this section enters the viewport */
  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    let beamTimer: number | undefined;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !wasInView.current) {
        wasInView.current = true;
        setTriggered(true);
        setShowBeam(true);
        beamTimer = window.setTimeout(() => setShowBeam(false), 700);
      } else if (!entry.isIntersecting && wasInView.current) {
        wasInView.current = false;
        setTriggered(false);
        setShowBeam(false);
        if (beamTimer !== undefined) window.clearTimeout(beamTimer);
      }
    }, { threshold: 0.01, rootMargin: "-4% 0px -4% 0px" });
    obs.observe(el);
    return () => {
      obs.disconnect();
      if (beamTimer !== undefined) window.clearTimeout(beamTimer);
    };
  }, [reduce]);

  /* stagger the section contents and clear their animation when they leave view */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.querySelectorAll<HTMLElement>(
      ":scope > div > section > *, :scope > div > div > *, :scope > section > *"
    )).slice(0, 14);
    if (!triggered || reduce || !animateChildrenRef.current) {
      kids.forEach((kid) => {
        kid.classList.remove("assemble-child");
        kid.style.removeProperty("animation-delay");
      });
      return;
    }
    kids.forEach((kid) => {
      kid.classList.remove("assemble-child");
    });
    void el.offsetWidth;
    kids.forEach((kid, i) => {
      kid.style.animationDelay = `${i * 0.04}s`;
      kid.classList.add("assemble-child");
    });
  }, [triggered, reduce]);

  /* burst particles — fewer on mobile for perf */
  useEffect(() => {
    if (!triggered || reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width  = W;
    canvas.height = H;

    const mobile = W < 768;
    const COUNT  = mobile ? 24 : 52;
    const COLORS = ["#6366f1", "#22d3ee", "#ec4899", "#818cf8", "#34d399"];

    const particles = Array.from({ length: COUNT }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * (mobile ? 4 : 7) + 1.5;
      return {
        x: W * (0.15 + Math.random() * 0.7),
        y: H * (0.15 + Math.random() * 0.7),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: Math.random() * (mobile ? 2 : 3.5) + 0.8,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 1,
        decay: Math.random() * 0.028 + 0.022,
      };
    });

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      let alive = false;
      particles.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.92; p.vy *= 0.92;
        p.life -= p.decay;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle   = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur  = mobile ? 5 : 10;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.shadowBlur  = 0;
      if (alive) raf = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, W, H);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [triggered, reduce]);

  /* scroll-driven depth — gentler on mobile */
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={`relative ${className ?? ""}`}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1200px",
      }}
    >
      {/* burst canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-30 w-full h-full"
      />

      {/* scan beam */}
      <AnimatePresence>
        {showBeam && (
          <motion.div
            aria-hidden
            className="scan-beam pointer-events-none absolute inset-x-0 z-50 h-[2px] rounded-full"
            initial={{ y: "0%", opacity: 1 }}
            animate={{ y: "105%", opacity: [1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>

      {/* fragment assembly */}
      <motion.div
        initial={{
          opacity: 0,
          scale: mobile ? 0.88 : 0.74,
          rotateX: 26,
          rotateY: -16,
          rotateZ: 4,
          y: 72,
        }}
        animate={triggered ? {
          opacity: 1, scale: 1,
          rotateX: 0, rotateY: 0, rotateZ: 0,
          y: 0,
        } : {
          opacity: 0,
          scale: mobile ? 0.88 : 0.74,
          rotateX: 26, rotateY: -16, rotateZ: 4, y: 72,
        }}
        transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* chromatic flash */}
        <AnimatePresence>
          {triggered && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-40 rounded-[inherit]"
              initial={{ opacity: mobile ? 0.4 : 0.65 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                background: "linear-gradient(112deg, rgba(255,255,255,0.34) 0%, transparent 18%, rgba(99,102,241,0.28) 42%, rgba(34,211,238,0.34) 56%, transparent 78%), radial-gradient(ellipse at 16% 0%, rgba(255,255,255,0.2), transparent 48%), linear-gradient(135deg, rgba(99,102,241,0.28), rgba(34,211,238,0.22) 52%, rgba(236,72,153,0.18))",
                mixBlendMode: "screen",
                border: "1px solid rgba(255,255,255,0.24)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.38), inset 0 -1px 0 rgba(34,211,238,0.2)",
              }}
            />
          )}
        </AnimatePresence>

        {children}
      </motion.div>
    </motion.div>
  );
}

/* kept for backward compat */
export function ScrollDepth({ children, className }: { children: React.ReactNode; className?: string }) {
  return <Assemble4D className={className}>{children}</Assemble4D>;
}

/* ── Letter-by-letter 3D split heading ── */
export function SplitHeading({
  text, className, delay = 0,
}: {
  text: string; className?: string; delay?: number;
}) {
  const reduce = useReducedMotion();
  const words  = text.split(" ");
  return (
    <span className={className} aria-label={text} style={{ display: "inline" }}>
      {words.map((word, wi) => (
        <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
          {word.split("").map((char, ci) => (
            <motion.span
              key={ci}
              style={{ display: "inline-block", transformStyle: "preserve-3d" }}
              initial={reduce ? false : { opacity: 0, y: 22, rotateX: 36, scale: 0.82 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: false, margin: "-4% 0px -4% 0px" }}
              transition={{
                duration: 0.38,
                delay: delay + wi * 0.055 + ci * 0.01,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {char}
            </motion.span>
          ))}
          {wi < words.length - 1 && <span style={{ display: "inline-block" }}>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/* ── Section heading ── */
export function SectionHeading({
  index, kicker, title, lede,
}: {
  index: string; kicker: string; title: string; lede?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <Reveal className="max-w-2xl" variant="fadeUp">
      <motion.p
        className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent"
        initial={{ opacity: 0, x: -18 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, margin: "-4% 0px -4% 0px" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        {index} / {kicker}
      </motion.p>
      <h2
        className="mt-3 font-display text-4xl leading-none text-ink sm:text-5xl"
        style={{ transformStyle: "preserve-3d" }}
      >
        {reduce ? title : <SplitHeading text={title} delay={0.1} />}
      </h2>
      {lede ? (
        <motion.p
          className="mt-4 text-base leading-7 text-muted sm:text-lg"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-4% 0px -4% 0px" }}
          transition={{ duration: 0.4, delay: 0.08, ease: "easeOut" }}
        >
          {lede}
        </motion.p>
      ) : null}
    </Reveal>
  );
}
