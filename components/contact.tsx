"use client";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Snackbar from "@mui/material/Snackbar";
import Tooltip from "@mui/material/Tooltip";
import { useState } from "react";
import { profile } from "@/lib/data";
import { CardHover, Reveal, SectionHeading } from "@/components/reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
      <SectionHeading
        index="07"
        kicker="Contact"
        title="Write, call, or open the profile."
        lede="Email is the fastest path. LinkedIn is public. GitHub is ready the moment the profile URL is added."
      />

      <div className="animated-border mt-10 rounded-[1.8rem]" style={{ "--ab-radius": "1.8rem" } as React.CSSProperties}>
        <Reveal variant="zoomIn" className="rounded-[1.8rem] border border-line bg-card p-6 sm:p-10 glass-card gloss">
          <Reveal variant="fadeUp" delay={0.1}>
            <a
              href={`mailto:${profile.email}`}
              className="block font-display text-[clamp(1.7rem,5vw,3.6rem)] leading-none text-ink no-underline break-words hover:text-accent transition-colors duration-300"
            >
              {profile.email}
            </a>
            <p className="mt-4 text-sm text-muted">{profile.location} · 500081</p>
          </Reveal>

          <Reveal variant="fadeUp" delay={0.18} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button variant="contained" onClick={copyEmail} className="futuristic-action">Copy email</Button>
            <Button variant="outlined" color="inherit" href={`mailto:${profile.email}`} className="!border-line futuristic-action">Open mail</Button>
            <Button variant="outlined" color="inherit" href={profile.linkedin} target="_blank" rel="noreferrer" className="!border-line futuristic-action">LinkedIn</Button>
            {profile.github ? (
              <Button variant="outlined" color="inherit" href={profile.github} target="_blank" rel="noreferrer" className="!border-line futuristic-action">GitHub</Button>
            ) : null}
          </Reveal>

          <Reveal variant="fadeUp" delay={0.26} className="mt-8 grid w-full grid-cols-3 place-items-center sm:flex sm:w-auto sm:justify-start sm:gap-2">
            <Tooltip title="Email">
              <IconButton component="a" href={`mailto:${profile.email}`} aria-label="Email" color="inherit" className="!h-10 !w-10 !border !border-line !p-0">
                <EmailOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="LinkedIn">
              <IconButton component="a" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" color="inherit" className="!h-10 !w-10 !border !border-line !p-0">
                <LinkedInIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title={profile.github ? "GitHub" : "GitHub URL not added yet"}>
              <span>
                <IconButton
                  component={profile.github ? "a" : "button"}
                  href={profile.github || undefined}
                  target={profile.github ? "_blank" : undefined}
                  rel={profile.github ? "noreferrer" : undefined}
                  aria-label="GitHub"
                  color="inherit"
                  disabled={!profile.github}
                  className="!h-10 !w-10 !border !border-line !p-0"
                >
                  <GitHubIcon fontSize="small" />
                </IconButton>
              </span>
            </Tooltip>
          </Reveal>
        </Reveal>
      </div>

      <Snackbar
        open={copied}
        autoHideDuration={2400}
        onClose={() => setCopied(false)}
        message="Email copied"
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </section>
  );
}
