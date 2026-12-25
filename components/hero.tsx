"use client";

import Button from "@mui/material/Button";
import Image from "next/image";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";

const lines = [
  "Full-stack product work",
  "React · Angular · NestJS · Node.js",
  "MERN Stack — MongoDB, Express, React, Node",
  "Prompt engineering & AI, in progress",
];
const portraitImages = ["/hero-portrait.webp", "/hero-portrait-alt.webp"];

function AnimatedName({ text, delay, reduce, accent = false }: {
  text: string;
  delay: number;
  reduce: boolean | null;
  accent?: boolean;
}) {
  return (
    <motion.span
      aria-hidden="true"
      className={`block ${accent ? "hero-name-accent italic" : ""}`}
    >
      {Array.from(text).map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          className="inline-block"
          initial={reduce ? false : { opacity: 1, y: 28, rotateX: 48, rotateY: -18, scale: 0.72 }}
          animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
          transition={{
            duration: 0.68,
            delay: delay + index * 0.035,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ transformStyle: "preserve-3d", transformOrigin: "50% 100%" }}
        >
          {letter}
        </motion.span>
      ))}
    </motion.span>
  );
}

function Portrait() {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const next = (index + 1) % portraitImages.length;

  useEffect(() => {
    const id = window.setInterval(() => {
      setFlipping(true);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % portraitImages.length);
        setFlipping(false);
      }, 500);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const fallback = (
    <div className="absolute inset-0 flex flex-col justify-between bg-[radial-gradient(circle_at_30%_20%,var(--glow),transparent_45%),linear-gradient(160deg,var(--card),var(--paper))] p-6 z-0">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <span>Portrait</span>
        <span className="text-pine">Hyderabad</span>
      </div>
      <p className="font-display text-7xl leading-none text-ink sm:text-8xl">Ap</p>
      <p className="font-display text-2xl italic text-ink">Software engineer</p>
    </div>
  );

  return (
    <div className="relative mx-auto w-full max-w-sm" style={{ perspective: "1000px" }}>
      <div aria-hidden className="orbit-field">
        <span className="orbit-ring orbit-ring-a" />
        <span className="orbit-ring orbit-ring-b" />
      </div>
      <div className="absolute -left-3 top-8 hidden h-24 w-24 rounded-full border border-accent/40 sm:block" />
      <div className="absolute -bottom-4 -right-3 h-full w-full rounded-[2rem] border border-line" />

      {/* Bottom card — starts exactly behind top, slides forward when flip begins */}
      <motion.div
        animate={flipping
          ? { scale: 1, y: 0, zIndex: 20 }
          : { scale: 0.97, y: 6, zIndex: 0 }
        }
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[2rem] overflow-hidden border border-line bg-card shadow-[0_30px_80px_-40px_rgba(99,102,241,0.35)]"
        style={{ zIndex: flipping ? 20 : 0 }}
      >
        {fallback}
        <motion.div
          animate={flipping ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 z-10"
        >
          <Image src={portraitImages[next]} alt={`Portrait ${next + 1}`} fill sizes="(min-width: 1024px) 24rem, 90vw" unoptimized fetchPriority="low" className="object-cover" />
        </motion.div>
      </motion.div>

      {/* Top card — slides away to the side */}
      <motion.div
        animate={
          flipping
            ? { x: "60%", y: -16, rotate: 10, scale: 0.9, zIndex: 10 }
            : { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 10 }
        }
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-card shadow-[0_30px_80px_-40px_rgba(99,102,241,0.35)]"
        style={{ zIndex: 10 }}
      >
        <Image src={portraitImages[index]} alt={`Portrait ${index + 1}`} fill preload fetchPriority="high" sizes="(min-width: 1024px) 24rem, 90vw" unoptimized className="object-cover" />
      </motion.div>
    </div>
  );
}

function useTypewriter(words: string[], typingSpeed = 45, deletingSpeed = 30, pauseMs = 500) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const current = words[wordIndex];
    const atWordEnd = !isDeleting && displayed.length === current.length;
    const delay = atWordEnd ? pauseMs : isDeleting ? deletingSpeed : typingSpeed;
    const step = 2;

    const id = window.setTimeout(() => {
      if (!isDeleting) {
        if (atWordEnd) {
          setIsDeleting(true);
          return;
        }
        const nextLength = Math.min(displayed.length + step, current.length);
        setDisplayed(current.slice(0, nextLength));
      } else {
        const nextLength = Math.max(0, displayed.length - step);
        setDisplayed(current.slice(0, nextLength));
        if (nextLength === 0) {
          setIsDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(id);
  }, [displayed, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return displayed;
}

function HeroTagline() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(reduce ? [] : lines);

  return (
    <motion.p
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative z-10 inline-flex min-h-12 w-fit max-w-full items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:min-h-8"
    >
      <span className="relative flex h-2 w-2">
        <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-pine" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-pine" />
      </span>
      <span className="min-w-0">
        {reduce ? lines[0] : typed}
        <span className="ml-0.5 inline-block h-[0.75em] w-[2px] bg-pine align-middle animate-pulse" />
      </span>
    </motion.p>
  );
}

function HeroName({ reduce }: { reduce: boolean | null }) {
  const nameRef = useRef<HTMLDivElement>(null);
  const nameInView = useInView(nameRef, {
    once: false,
    amount: 0.1,
    margin: "-4% 0px -4% 0px",
  });

  return (
    <div ref={nameRef}>
      <motion.h1
        aria-label="Anurag Pramanik"
        initial={reduce ? false : { opacity: 0, x: "-100vw", y: 64, z: 0, rotateY: -18, rotateZ: -9, scale: 0.86 }}
        animate={reduce || nameInView ? {
          opacity: 1,
          x: 0, y: 0, z: 0, rotateY: 0, rotateZ: 0, scale: 1,
        } : {
          opacity: 0, x: "-100vw", y: 64, z: 0, rotateY: -18, rotateZ: -9, scale: 0.86,
        }}
        transition={{ type: "spring", stiffness: 125, damping: 14, mass: 0.85, bounce: 0.48 }}
        style={{ transformStyle: "preserve-3d", transformOrigin: "left bottom" }}
        className="hero-title-shine relative z-10 mt-6 font-display text-[clamp(3.4rem,11vw,7.4rem)] leading-[0.86] tracking-[-0.03em] text-ink"
      >
        <AnimatedName text="Anurag" delay={0.08} reduce={reduce} />
        <AnimatedName text="Pramanik" delay={0.28} reduce={reduce} accent />
      </motion.h1>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY1      = useTransform(scrollYProgress, [0, 0.4], [0, -80]);
  const heroY2      = useTransform(scrollYProgress, [0, 0.4], [0, -140]);
  const heroScale   = useTransform(scrollYProgress, [0, 0.4], [1, 0.94]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.65]);

  return (
    <section id="top" className="relative mx-auto grid max-w-6xl items-start gap-12 px-4 pb-8 pt-28 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:pt-32" style={{ perspective: "1200px" }}>
      {/* Parallax depth orbs */}
      {!reduce && (
        <>
          <motion.div
            aria-hidden
            style={{ y: heroY2, background: "radial-gradient(circle, rgba(99,102,241,0.7), transparent 65%)" }}
            className="pointer-events-none absolute -top-20 -left-20 h-[420px] w-[420px] rounded-full opacity-20"
          />
          <motion.div
            aria-hidden
            style={{ y: heroY1, background: "radial-gradient(circle, rgba(34,211,238,0.6), transparent 65%)" }}
            className="pointer-events-none absolute top-10 right-0 h-[280px] w-[280px] rounded-full opacity-15"
          />
        </>
      )}
      <svg aria-hidden="true" className="hero-glass-triangle" viewBox="0 0 440 340" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="hero-glass-fill" x1="74" y1="40" x2="360" y2="304" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity=".2" /><stop offset=".48" stopColor="#818cf8" stopOpacity=".09" /><stop offset="1" stopColor="#22d3ee" stopOpacity=".12" />
          </linearGradient>
          <linearGradient id="hero-glass-edge" x1="84" y1="42" x2="370" y2="292" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity=".24" /><stop offset=".55" stopColor="#a5b4fc" stopOpacity=".1" /><stop offset="1" stopColor="#67e8f9" stopOpacity=".18" />
          </linearGradient>
          <linearGradient id="hero-glass-parallelogram-fill" x1="34" y1="58" x2="390" y2="282" gradientUnits="userSpaceOnUse">
            <stop stopColor="#67e8f9" stopOpacity=".12" /><stop offset=".52" stopColor="#818cf8" stopOpacity=".08" /><stop offset="1" stopColor="white" stopOpacity=".16" />
          </linearGradient>
        </defs>
        <g className="hero-glass-parallelogram">
          <path d="M70 54Q73 43 87 43H402Q417 43 412 57L338 274Q334 286 320 286H26Q12 286 17 272L70 54Z" transform="translate(-24 22)" fill="url(#hero-glass-parallelogram-fill)" stroke="#a5f3fc" strokeOpacity=".34" strokeWidth="1.5" />
          <path d="M78 61H392L326 267H29" transform="translate(-24 22)" stroke="white" strokeOpacity=".24" strokeWidth="1" />
        </g>
        <path d="M214 28Q232 17 246 38L389 267Q402 288 378 299Q373 302 365 302H75Q48 302 62 278L214 28Z" transform="translate(15 14)" fill="#6366f1" fillOpacity=".1" stroke="#a5b4fc" strokeOpacity=".1" strokeWidth="2" />
        <path d="M214 28Q232 17 246 38L389 267Q402 288 378 299Q373 302 365 302H75Q48 302 62 278L214 28Z" fill="url(#hero-glass-fill)" stroke="url(#hero-glass-edge)" strokeWidth="1.5" />
        <path d="M219 47L375 277Q381 286 369 288H91" stroke="white" strokeOpacity=".24" strokeWidth="1" />
      </svg>
      <motion.div className="relative z-10 order-2 lg:order-none lg:col-start-1 lg:row-start-1" style={reduce ? undefined : { y: heroY1, scale: heroScale, opacity: heroOpacity }}>
        <HeroTagline />

        <HeroName reduce={reduce} />

        <motion.div
          aria-hidden
          initial={reduce ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.82, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 h-px w-40 origin-left bg-gradient-to-r from-accent via-pine to-transparent sm:w-56"
          style={{ boxShadow: "0 0 12px var(--glow)" }}
        />

        <p className="relative z-10 isolate mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
          <span className="relative block">
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="summary-background-flash"
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: [0, 0.85, 0], scale: [0.94, 1.02, 1] }}
                viewport={{ once: false, amount: 0.2, margin: "-4% 0px -4% 0px" }}
                transition={{ duration: 0.82, ease: "easeOut" }}
              />
            )}
            <span className="relative z-10 block">{profile.summary}</span>
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="summary-letter-shine"
                initial={{ opacity: 0, backgroundPosition: "100% 0%" }}
                whileInView={{ opacity: [0, 1, 0], backgroundPosition: ["100% 0%", "0% 0%"] }}
                viewport={{ once: false, amount: 0.2, margin: "-4% 0px -4% 0px" }}
                transition={{ duration: 1.1, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.2 }}
              >
                {profile.summary}
              </motion.span>
            )}
          </span>
        </p>
      </motion.div>

      <motion.div
        className="relative z-10 order-first lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1"
        style={reduce ? undefined : { y: heroY2 }}
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <Portrait />
        <dl className="mt-6 grid grid-cols-3 gap-2 text-center">
          {[
            [profile.tenure, "Building software"],
            ["6+", "Products shipped"],
            ["Azure", "Certified"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-line bg-card px-2 py-3 glass-card gloss depth-shadow">
              <dt className="font-display text-xl text-ink sm:text-2xl">{value}</dt>
              <dd className="mt-1 text-[11px] leading-4 text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
      <motion.div className="relative z-10 order-3 lg:order-none lg:col-start-1 lg:row-start-2">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.7 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <Button variant="contained" href="#projects" className="futuristic-action">See the work</Button>
          <Button variant="outlined" color="inherit" href="#contact" className="!border-line futuristic-action">Start a conversation</Button>
          <Button variant="text" color="inherit" href={profile.cv} download="CV_ANURAG-PRAMANIK.pdf" className="futuristic-action">Download CV</Button>
        </motion.div>

      </motion.div>
    </section>
  );
}
