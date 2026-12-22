"use client";

import Button from "@mui/material/Button";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const lines = [
  "Full-stack product work",
  "React · Angular · NestJS · Node.js",
  "MERN Stack — MongoDB, Express, React, Node",
  "Prompt engineering & AI, in progress",
];

function Portrait() {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const images = ["/img.png", "/img1.png"];
  const next = (index + 1) % images.length;

  useEffect(() => {
    const id = window.setInterval(() => {
      setFlipping(true);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % images.length);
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
          <Image src={images[next]} alt={`Portrait ${next + 1}`} fill sizes="(min-width: 1024px) 24rem, 90vw" className="object-cover" />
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
        <Image src={images[index]} alt={`Portrait ${index + 1}`} fill priority sizes="(min-width: 1024px) 24rem, 90vw" className="object-cover" />
      </motion.div>
    </div>
  );
}

function useTypewriter(words: string[], typingSpeed = 60, deletingSpeed = 35, pauseMs = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const delay = isDeleting ? deletingSpeed : typingSpeed;

    const id = window.setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(current.slice(0, displayed.length + 1));
        if (displayed.length + 1 === current.length) {
          window.setTimeout(() => setIsDeleting(true), pauseMs);
        }
      } else {
        setDisplayed(current.slice(0, displayed.length - 1));
        if (displayed.length - 1 === 0) {
          setIsDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(id);
  }, [displayed, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return displayed;
}

export function Hero() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(reduce ? [] : lines);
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
      <motion.div className="order-2 lg:order-none lg:col-start-1 lg:row-start-1" style={reduce ? undefined : { y: heroY1, scale: heroScale, opacity: heroOpacity }}>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-pine" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-pine" />
          </span>
          {reduce ? lines[0] : typed}
          <span className="ml-0.5 inline-block w-[2px] h-[0.75em] bg-pine align-middle animate-pulse" />
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.7 }}
          className="mt-6 font-display text-[clamp(3.4rem,11vw,7.4rem)] leading-[0.86] tracking-[-0.03em] text-ink"
        >
          Anurag
          <span className="block italic text-accent">Pramanik</span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.7 }}
          className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg"
        >
          {profile.summary}
        </motion.p>
      </motion.div>

      <motion.div
        className="order-first lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1"
        style={reduce ? undefined : { y: heroY2 }}
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <Portrait />
        <dl className="mt-6 grid grid-cols-3 gap-2 text-center">
          {[
            [profile.tenure, "Building software"],
            ["6", "Products shipped"],
            ["Azure", "Certified"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-line bg-card px-2 py-3 glass-card gloss depth-shadow">
              <dt className="font-display text-xl text-ink sm:text-2xl">{value}</dt>
              <dd className="mt-1 text-[11px] leading-4 text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
      <motion.div className="order-3 lg:order-none lg:col-start-1 lg:row-start-2">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.7 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <Button variant="contained" href="#projects" className="futuristic-action">See the work</Button>
          <Button variant="outlined" color="inherit" href="#contact" className="!border-line futuristic-action">Start a conversation</Button>
          <Button variant="text" color="inherit" href={profile.cv} className="futuristic-action">Download CV</Button>
        </motion.div>

      </motion.div>
    </section>
  );
}
