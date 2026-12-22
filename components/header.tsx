"use client";

import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, profile } from "@/lib/data";
import { useThemeMode } from "@/components/providers";

function useClock() {
  const [label, setLabel] = useState("--:--");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: profile.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());

    const tick = () => setLabel(format());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return label;
}

export function SiteHeader({ active }: { active: string }) {
  const { mode, toggle } = useThemeMode();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const clock = useClock();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const themeButton = (
    <Tooltip title={mode === "dark" ? "Switch to light" : "Switch to dark"}>
      <IconButton
        aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        onClick={toggle}
        color="inherit"
        className="!border !border-line !bg-card"
      >
        <motion.span
          key={mode}
          initial={reduce ? false : { rotate: -70, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="flex"
        >
          {mode === "dark" ? (
            <LightModeOutlinedIcon fontSize="small" />
          ) : (
            <DarkModeOutlinedIcon fontSize="small" />
          )}
        </motion.span>
      </IconButton>
    </Tooltip>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        scrolled ? "border-b border-line glass-card backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-ink no-underline">
          <span className="grid h-9 w-9 place-items-center rounded-full overflow-hidden border border-line">
            <Image
              src="/logo.jpeg"
              alt="Logo"
              width={36}
              height={36}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="hidden font-medium sm:inline">{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Sections">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-full px-3 py-2 text-sm no-underline transition-colors ${
                active === item.id
                  ? "bg-ink text-paper"
                  : "text-muted hover:text-ink"
              }`}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:block">
            <span className="text-pine">HYD</span> {clock}
          </p>
          {themeButton}
          <IconButton
            aria-label="Open menu"
            className="!border !border-line !bg-card lg:!hidden"
            color="inherit"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </div>
      </div>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        sx={{
          width: "min(100%, 20rem)",
          backgroundColor: "var(--bg-card)",
          color: "var(--text-ink)",
        }}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            Menu
          </p>
          <IconButton aria-label="Close menu" onClick={() => setOpen(false)} color="inherit">
            <CloseIcon />
          </IconButton>
        </div>
        <nav className="flex flex-col px-3 pb-6" aria-label="Mobile sections">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-3 py-3 text-lg text-ink no-underline hover:bg-paper"
            >
              {item.label}
            </a>
          ))}
          <p className="mt-4 px-3 font-mono text-xs uppercase tracking-[0.16em] text-pine">
            Hyderabad {clock}
          </p>
        </nav>
      </Drawer>
    </header>
  );
}
