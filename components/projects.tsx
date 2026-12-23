"use client";

import CloseIcon from "@mui/icons-material/Close";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { AnimatePresence, motion, useReducedMotion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import { projectFilters, projects, type Project, type ProjectFilter } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/reveal";

function ProjectCard({ project, index, onClick }: { project: Project; index: number; onClick: (anchor: HTMLElement) => void }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });
  const glowX = useTransform(rawX, [-0.5, 0.5], [0, 100]);
  const glowY = useTransform(rawY, [-0.5, 0.5], [0, 100]);
  const glossBg = useTransform(
    [glowX, glowY],
    ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.13) 0%, transparent 55%)`
  );

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={(event) => onClick(event.currentTarget)}
      onMouseMove={onMove}
      onMouseLeave={() => { rawX.set(0); rawY.set(0); }}
      style={{
        transformStyle: "preserve-3d",
        rotateX: reduce ? 0 : rotateX,
        rotateY: reduce ? 0 : rotateY,
        "--ab-radius": "1.5rem",
        "--project-duration-a": `${7 + index * 0.65}s`,
        "--project-duration-b": `${9 + index * 0.8}s`,
        "--project-direction-a": index % 2 === 0 ? "normal" : "reverse",
        "--project-direction-b": index % 2 === 0 ? "reverse" : "normal",
        "--project-phase": `${index * -0.7}s`,
        "--project-orb-duration": `${15 + index * 1.4}s`,
        "--project-orb-direction": index % 2 === 0 ? "normal" : "reverse",
        "--project-orb-phase": `${index * -1.35}s`,
      } as React.CSSProperties}
      whileHover={reduce ? undefined : { scale: 1.03, z: 40 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="project-border glass-card gloss group relative h-full w-full cursor-pointer rounded-[1.5rem] border border-line bg-card p-6 text-left overflow-hidden"
    >
      <div aria-hidden className="project-orb" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-10"
        style={{ background: glossBg }}
      />
      <div className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.06) 0%, rgba(34,211,238,0.04) 100%)" }}
      />
      <div className="relative z-20">
        <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{project.context}</p>
        <span className="text-sm text-muted transition-transform group-hover:translate-x-1">Open →</span>
      </div>
      <h3 className="mt-4 font-display text-3xl text-ink sm:text-4xl" style={{ transform: "translateZ(20px)" }}>{project.name}</h3>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted glass-card">{tech}</span>
        ))}
      </div>
      </div>
    </motion.button>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [active, setActive] = useState<Project | null>(null);
  const [modalAnchor, setModalAnchor] = useState<{ x: number; y: number } | null>(null);
  const dialogPanelRef = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const reduce = useReducedMotion();

  const visible =
    filter === "all" ? projects : projects.filter((project) => project.filters.includes(filter));

  useLayoutEffect(() => {
    const panel = dialogPanelRef.current;
    if (!active || !modalAnchor || !panel) return;

    const bounds = panel.getBoundingClientRect();
    const originX = fullScreen ? 50 : ((modalAnchor.x - bounds.left) / bounds.width) * 100;
    const originY = fullScreen ? 50 : ((modalAnchor.y - bounds.top) / bounds.height) * 100;
    panel.style.setProperty("--project-dialog-origin-x", `${Math.max(0, Math.min(100, originX))}%`);
    panel.style.setProperty("--project-dialog-origin-y", `${Math.max(0, Math.min(100, originY))}%`);
    panel.style.setProperty("--project-dialog-turn", fullScreen ? "360deg" : modalAnchor.x < window.innerWidth / 2 ? "360deg" : "-360deg");
  }, [active, fullScreen, modalAnchor]);

  return (
    <section id="projects" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20" style={{ perspective: "1200px" }}>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          index="03"
          kicker="Projects"
          title="Six products, from HR systems to an AI logo bench."
          lede="Open a card for the full story. Filters follow the stack, not a marketing category."
        />
        <Reveal variant="fadeRight" delay={0.1}>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {projectFilters.map((item) => (
              <Chip
                key={item.id}
                label={item.label}
                clickable
                color={filter === item.id ? "primary" : "default"}
                variant={filter === item.id ? "filled" : "outlined"}
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
              />
            ))}
          </div>
        </Reveal>
      </div>

      <motion.ul layout className="mt-10 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => {
            const wide = project.featured && filter === "all";
            return (
              <motion.li
                layout
                key={project.id}
                initial={reduce ? false : {
                  opacity: 0,
                  x: i % 2 === 0 ? -42 : 42,
                  y: 34,
                  z: -48,
                  scale: 0.9,
                  rotateX: 10,
                  rotateY: i % 2 === 0 ? -10 : 10,
                  rotateZ: i % 2 === 0 ? -1 : 1,
                }}
                whileInView={reduce ? undefined : {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  z: 0,
                  scale: 1,
                  rotateX: 0,
                  rotateY: 0,
                  rotateZ: 0,
                }}
                viewport={{ once: false, amount: 0.45, margin: "-4% 0px -4% 0px" }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.88, y: 20, rotateX: -8 }}
                transition={{ type: "spring", stiffness: 280, damping: 26, mass: 0.45, bounce: 0.08, delay: i * 0.04 }}
                style={{ transformStyle: "preserve-3d" }}
                className={wide ? "md:col-span-2" : undefined}
              >
                <ProjectCard
                  project={project}
                  index={i}
                  onClick={(anchor) => {
                    const bounds = anchor.getBoundingClientRect();
                    setModalAnchor({ x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 });
                    setActive(project);
                  }}
                />
              </motion.li>
            );
          })}
          {filter === "all" && visible.length === projects.length && (
            <motion.li
              key="project-light-slot"
              aria-hidden="true"
              initial={reduce ? false : { opacity: 0, scale: 0.82, rotateY: -24 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: false, amount: 0.35, margin: "-4% 0px -4% 0px" }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="project-light-slot"
            >
              <div className="project-light-field">
                <span className="project-light-pass project-light-pass-a" />
                <span className="project-light-pass project-light-pass-b" />
                <span className="project-light-pass project-light-pass-c" />
              </div>
            </motion.li>
          )}
        </AnimatePresence>
      </motion.ul>

      <Dialog
        open={Boolean(active)}
        onClose={() => setActive(null)}
        fullScreen={fullScreen}
        fullWidth
        maxWidth="md"
        transitionDuration={{ enter: 620, exit: 420 }}
        sx={{
          "& .MuiBackdrop-root": {
            backgroundColor: "rgba(4, 8, 20, 0.42)",
            backdropFilter: "blur(10px) saturate(115%)",
          },
        }}
        aria-labelledby="project-title"
      >
        <DialogContent
          ref={dialogPanelRef}
          className={`project-dialog-panel !text-ink ${active ? "is-open" : "is-closing"}`}
        >
          <div aria-hidden className="project-dialog-rim" />
          <div aria-hidden className="project-dialog-scan" />
          <div aria-hidden className="project-dialog-world">
            <span className="project-dialog-world__ring project-dialog-world__ring--a" />
            <span className="project-dialog-world__ring project-dialog-world__ring--b" />
            <span className="project-dialog-world__ring project-dialog-world__ring--c" />
            <span className="project-dialog-world__ring project-dialog-world__ring--d" />
            <span className="project-dialog-world__ring project-dialog-world__ring--e" />
            <span className="project-dialog-world__ring project-dialog-world__ring--f" />
            <span className="project-dialog-world__ring project-dialog-world__ring--g" />
            <span className="project-dialog-world__core" />
          </div>
          {active ? (
            <div className="project-dialog-content">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{active.context}</p>
                  <h3 id="project-title" className="mt-2 font-display text-4xl text-ink">{active.name}</h3>
                </div>
                <IconButton aria-label="Close project details" onClick={() => setActive(null)} color="inherit">
                  <CloseIcon />
                </IconButton>
              </div>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{active.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {active.stack.map((tech) => (
                  <Chip key={tech} label={tech} variant="outlined" size="small" />
                ))}
              </div>
              <ul className="mt-6 space-y-3">
                {active.highlights.map((item) => (
                  <li key={item} className="border-t border-line pt-3 text-sm leading-6 text-ink sm:text-base">{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
